/* Spotify integration for the vinyl card.
 *
 * Authorization Code flow with PKCE: no client secret exists anywhere in this
 * code. It activates only when a Client ID is configured
 * (<meta name="spotify-client-id" content="...">); until then the card keeps
 * showing Spotify's own embed, which is genuinely connected to Spotify already.
 *
 * Everything shown comes from the Spotify Web API for the signed-in visitor:
 * their own current playback, library and playlists. Nothing is hard-coded.
 */
export default function spotifyLive() {
  "use strict";

  var SCOPES = [
    "user-read-playback-state", "user-read-currently-playing", "user-modify-playback-state",
    "user-library-read", "user-library-modify",
    "playlist-read-private", "playlist-modify-private", "playlist-modify-public"
  ].join(" ");
  var AUTH_URL = "https://accounts.spotify.com/authorize";
  var TOKEN_URL = "https://accounts.spotify.com/api/token";
  var API = "https://api.spotify.com/v1";
  var K = { tokens: "sp_tokens", verifier: "sp_verifier", state: "sp_state" };
  var POLL_MS = 5000;

  /* ---------- small helpers ---------- */
  function $(root, sel) { return root.querySelector(sel); }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function b64url(buf) {
    var s = "", b = new Uint8Array(buf);
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function randomString(n) {
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
    var a = new Uint8Array(n), out = "";
    crypto.getRandomValues(a);
    for (var i = 0; i < n; i++) out += chars[a[i] % chars.length];
    return out;
  }
  function challengeFor(verifier) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)).then(b64url);
  }
  function form(o) {
    return Object.keys(o).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(o[k]); }).join("&");
  }

  /* ---------- OAuth (PKCE) ---------- */
  var cfg = { clientId: "", redirectUri: "" };

  function getTokens() { try { return JSON.parse(load(K.tokens) || "null"); } catch (e) { return null; } }
  function saveTokens(t, prev) {
    var tok = {
      access: t.access_token,
      refresh: t.refresh_token || (prev && prev.refresh) || null,
      exp: Date.now() + (t.expires_in || 3600) * 1000
    };
    store(K.tokens, JSON.stringify(tok));
    return tok;
  }

  function tokenRequest(body) {
    return fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error_description || j.error || "token_error"); e.status = r.status; e.code = j.error; throw e; }
        return j;
      });
    });
  }
  function exchangeCode(code, verifier) {
    return tokenRequest({
      client_id: cfg.clientId, grant_type: "authorization_code", code: code,
      redirect_uri: cfg.redirectUri, code_verifier: verifier
    }).then(function (j) { return saveTokens(j, null); });
  }
  function refreshTokens() {
    var t = getTokens();
    if (!t || !t.refresh) return Promise.reject(Object.assign(new Error("no_refresh"), { code: "no_refresh" }));
    return tokenRequest({ client_id: cfg.clientId, grant_type: "refresh_token", refresh_token: t.refresh })
      .then(function (j) { return saveTokens(j, t); });
  }

  /* Build the authorize URL and open it in a popup (full-page redirect if blocked). */
  function startAuth() {
    var verifier = randomString(96), state = randomString(24);
    store(K.verifier, verifier); store(K.state, state);
    return challengeFor(verifier).then(function (challenge) {
      var url = AUTH_URL + "?" + form({
        client_id: cfg.clientId, response_type: "code", redirect_uri: cfg.redirectUri,
        scope: SCOPES, state: state, code_challenge_method: "S256", code_challenge: challenge
      });
      var w = window.open(url, "spotify-auth", "width=480,height=740");
      if (!w) window.location.assign(url);
    });
  }

  /* Runs on every load: if this window is the OAuth return, hand the code over. */
  function handleReturn() {
    var q = new URLSearchParams(window.location.search);
    if (!q.has("code") && !q.has("error")) return null;
    if (q.get("state") !== load(K.state) || !load(K.state)) return null; // not ours
    var result = { code: q.get("code"), error: q.get("error") };
    history.replaceState(null, "", window.location.pathname + window.location.hash);
    if (window.opener && window.opener !== window) {
      try { window.opener.postMessage({ type: "spotify-auth", code: result.code, error: result.error, state: q.get("state") }, window.location.origin); } catch (e) {}
      window.close();
      return { handedOff: true };
    }
    return result;
  }

  /* ---------- Web API ---------- */
  var backoffUntil = 0;
  function ensureToken() {
    var t = getTokens();
    if (!t) return Promise.reject(Object.assign(new Error("no_token"), { code: "no_token" }));
    if (t.exp - Date.now() > 60000) return Promise.resolve(t);
    return refreshTokens();
  }
  function api(method, path, body, retried) {
    if (Date.now() < backoffUntil) return Promise.reject(Object.assign(new Error("rate_limited"), { code: "rate_limited" }));
    return ensureToken().then(function (t) {
      var opts = { method: method, headers: { Authorization: "Bearer " + t.access } };
      if (body !== undefined) { opts.headers["Content-Type"] = "application/json"; opts.body = JSON.stringify(body); }
      return fetch(API + path, opts);
    }).then(function (r) {
      if (r.status === 401 && !retried) return refreshTokens().then(function () { return api(method, path, body, true); });
      if (r.status === 401) throw Object.assign(new Error("expired"), { code: "expired" });
      if (r.status === 429) {
        backoffUntil = Date.now() + (parseInt(r.headers.get("Retry-After"), 10) || 5) * 1000;
        throw Object.assign(new Error("rate_limited"), { code: "rate_limited" });
      }
      if (r.status === 204) return null;
      return r.text().then(function (txt) {
        var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
        if (!r.ok) {
          var reason = j && j.error && (j.error.reason || j.error.message);
          throw Object.assign(new Error(reason || ("http_" + r.status)), { status: r.status, reason: reason });
        }
        return j;
      });
    }).catch(function (e) {
      if (e.code === "no_token" || e.code === "no_refresh" || e.code === "invalid_grant") throw Object.assign(new Error("expired"), { code: "expired" });
      throw e;
    });
  }

  /* ---------- the card ---------- */
  function Card(root) {
    var self = this;
    this.root = root;
    this.el = {
      title: $(root, ".sp-title"), artist: $(root, ".sp-artist"), tag: $(root, ".sp-tag"),
      art: $(root, ".sp-art img"), artBtn: $(root, ".sp-art"), add: $(root, ".sp-add"),
      more: $(root, ".sp-more"), play: $(root, ".sp-play"), menu: $(root, ".sp-menu"), note: $(root, ".sp-note")
    };
    this.track = null; this.playing = false; this.saved = false; this.state = null; this.timer = null; this.noteTimer = null;
    this.audio = null; this.playlists = null;
    root.addEventListener("click", function (e) { self.onClick(e); });
    document.addEventListener("click", function (e) { if (!root.contains(e.target)) self.closeMenu(); });
    document.addEventListener("visibilitychange", function () { self.schedule(); });
  }

  Card.prototype.set = function (state, o) {
    o = o || {};
    this.state = state;
    this.root.setAttribute("data-state", state);
    if (o.title != null) this.setText(this.el.title, o.title);
    if (o.artist != null) this.setText(this.el.artist, o.artist);
    if (o.tag != null) this.el.tag.textContent = o.tag;
    if (o.art !== undefined) this.setArt(o.art);
    var playing = state === "playing";
    this.el.play.setAttribute("aria-label", playing ? "Pause" : "Play");
    this.el.play.setAttribute("aria-pressed", playing ? "true" : "false");
    var live = state === "playing" || state === "paused";
    this.el.add.disabled = !live; this.el.add.setAttribute("aria-disabled", live ? "false" : "true");
    this.el.add.setAttribute("aria-pressed", this.saved ? "true" : "false");
    this.el.add.setAttribute("aria-label", this.saved ? "Remove from Your Library" : "Save to Your Library");
  };
  Card.prototype.setText = function (node, text) {
    if (node.textContent === text) return;
    node.classList.add("swap");
    setTimeout(function () { node.textContent = text; node.classList.remove("swap"); }, 120);
  };
  Card.prototype.setArt = function (url) {
    var img = this.el.art, art = this.el.artBtn;
    if (!url) { art.classList.remove("has-img"); img.removeAttribute("src"); return; }
    if (img.getAttribute("src") === url) return;
    var pre = new Image();
    pre.onload = function () { img.src = url; art.classList.add("has-img"); };
    pre.src = url;
  };
  Card.prototype.say = function (msg, ms) {
    var n = this.el.note, self = this;
    n.textContent = msg; n.classList.add("on");
    clearTimeout(this.noteTimer);
    this.noteTimer = setTimeout(function () { n.classList.remove("on"); }, ms || 3600);
  };

  /* state presentation */
  Card.prototype.showDisconnected = function () {
    this.stopPoll(); this.track = null; this.saved = false;
    this.set("disconnected", { title: "Spotify", artist: "Connect to see what you're playing", tag: "Connect", art: null });
  };
  Card.prototype.showExpired = function () {
    this.stopPoll(); this.track = null;
    this.set("expired", { title: "Session expired", artist: "Reconnect to continue", tag: "Reconnect", art: null });
  };
  Card.prototype.showUnavailable = function (msg) {
    this.set("error", { title: "Can't reach Spotify", artist: msg || "Check your connection and retry", tag: "Retry", art: null });
  };
  Card.prototype.showIdle = function () {
    this.track = null; this.saved = false;
    this.set("idle", { title: "Nothing playing", artist: "Start something in Spotify", tag: "Open", art: null });
  };
  Card.prototype.showTrack = function (p) {
    var item = p.item, prevId = this.track && this.track.id;
    this.track = item; this.playing = !!p.is_playing;
    var imgs = (item.album && item.album.images) || [];
    var art = imgs.length ? (imgs[imgs.length - 1].width >= 64 ? imgs[imgs.length - 1] : imgs[0]).url : null;
    var artists = (item.artists || []).map(function (a) { return a.name; }).join(", ");
    if (item.id !== prevId) { this.saved = false; this.checkSaved(item.id); }
    this.set(p.is_playing ? "playing" : "paused", {
      title: item.name, artist: artists, art: art, tag: item.preview_url ? "Preview" : "Open"
    });
  };

  /* data */
  Card.prototype.poll = function () {
    var self = this;
    if (document.hidden) return Promise.resolve();
    return api("GET", "/me/player?additional_types=track").then(function (p) {
      if (!p || !p.item || p.item.type !== "track") { self.showIdle(); return; }
      self.showTrack(p);
    }).catch(function (e) { self.onError(e, true); });
  };
  Card.prototype.checkSaved = function (id) {
    var self = this;
    api("GET", "/me/tracks/contains?ids=" + encodeURIComponent(id)).then(function (r) {
      if (self.track && self.track.id === id) { self.saved = !!(r && r[0]); self.el.add.setAttribute("aria-pressed", self.saved ? "true" : "false"); self.el.add.setAttribute("aria-label", self.saved ? "Remove from Your Library" : "Save to Your Library"); }
    }).catch(function () {});
  };
  Card.prototype.onError = function (e, quiet) {
    if (e.code === "expired") return this.showExpired();
    if (e.code === "rate_limited") return;
    if (quiet && (this.state === "playing" || this.state === "paused")) return; // keep last good state
    this.showUnavailable(e.status ? "Spotify returned " + e.status : "Check your connection and retry");
  };
  Card.prototype.schedule = function () {
    var self = this;
    clearTimeout(this.timer);
    if (!getTokens() || this.state === "expired" || this.state === "disconnected") return;
    this.timer = setTimeout(function () { self.poll().then(function () { self.schedule(); }); }, POLL_MS);
  };
  Card.prototype.stopPoll = function () { clearTimeout(this.timer); };
  Card.prototype.refreshNow = function () {
    var self = this;
    this.set("loading", { title: "Loading", artist: "", tag: "", art: null });
    return this.poll().then(function () { self.schedule(); });
  };

  /* actions */
  Card.prototype.connect = function () {
    var self = this;
    this.set("loading", { title: "Connecting", artist: "", tag: "", art: null });
    startAuth().catch(function () { self.showUnavailable("Couldn't start sign-in"); });
  };
  Card.prototype.openTrack = function () {
    var url = this.track && this.track.external_urls && this.track.external_urls.spotify;
    window.open(url || "https://open.spotify.com", "_blank", "noopener");
  };
  Card.prototype.togglePlay = function () {
    var self = this;
    if (this.state === "disconnected" || this.state === "expired") return this.connect();
    if (this.state === "error") return this.refreshNow();
    var wasPlaying = this.state === "playing";
    var req = wasPlaying ? api("PUT", "/me/player/pause") : api("PUT", "/me/player/play");
    // optimistic, then confirm with the server
    if (this.track) this.set(wasPlaying ? "paused" : "playing");
    req.then(function () { setTimeout(function () { self.poll(); }, 600); }).catch(function (e) {
      if (e.code === "expired") return self.showExpired();
      if (self.track) self.set(wasPlaying ? "playing" : "paused");
      if (e.reason === "NO_ACTIVE_DEVICE" || e.status === 404) self.say("Open Spotify on a device, then press play");
      else if (e.reason === "PREMIUM_REQUIRED" || e.status === 403) self.say("Playback control needs Spotify Premium");
      else self.say("Couldn't control playback right now");
    });
  };
  Card.prototype.toggleSave = function () {
    var self = this, t = this.track;
    if (!t || this.el.add.disabled) return;
    var want = !this.saved;
    this.saved = want; this.set(this.state);
    api(want ? "PUT" : "DELETE", "/me/tracks", { ids: [t.id] }).then(function () {
      self.say(want ? "Saved to Your Library" : "Removed from Your Library", 2200);
    }).catch(function (e) {
      self.saved = !want; self.set(self.state);
      if (e.code === "expired") return self.showExpired();
      self.say("Couldn't update your library");
    });
  };
  Card.prototype.tagAction = function () {
    var self = this;
    if (this.state === "disconnected" || this.state === "expired") return this.connect();
    if (this.state === "error") return this.refreshNow();
    if (this.state === "idle") return window.open("https://open.spotify.com", "_blank", "noopener");
    var t = this.track; if (!t) return;
    if (t.preview_url) {
      if (!this.audio) { this.audio = new Audio(); this.audio.addEventListener("ended", function () { self.el.tag.textContent = "Preview"; }); }
      if (this.audio.src !== t.preview_url) this.audio.src = t.preview_url;
      if (this.audio.paused) { this.audio.play().then(function () { self.el.tag.textContent = "Stop"; }).catch(function () { self.openTrack(); }); }
      else { this.audio.pause(); this.el.tag.textContent = "Preview"; }
    } else {
      this.openTrack(); // previews are no longer returned for most apps: fall back to Spotify
    }
  };

  /* ··· menu */
  Card.prototype.menuItems = function () {
    var live = this.track;
    var items = [];
    if (live) {
      items.push({ id: "open", label: "Open in Spotify" });
      items.push({ id: "copy", label: "Copy track link" });
      items.push({ id: "playlist", label: "Add to a playlist" });
    } else {
      items.push({ id: "open-app", label: "Open Spotify" });
    }
    if (getTokens()) items.push({ id: "disconnect", label: "Disconnect Spotify" });
    else items.push({ id: "connect", label: "Connect Spotify" });
    return items;
  };
  Card.prototype.renderMenu = function (items, back) {
    var m = this.el.menu; m.innerHTML = "";
    items.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem");
      b.dataset.act = it.id; b.textContent = it.label; if (it.sub) b.dataset.sub = it.sub; m.appendChild(b);
    });
  };
  Card.prototype.openMenu = function () { this.renderMenu(this.menuItems()); this.el.menu.hidden = false; this.el.more.setAttribute("aria-expanded", "true"); };
  Card.prototype.closeMenu = function () { this.el.menu.hidden = true; this.el.more.setAttribute("aria-expanded", "false"); };
  Card.prototype.showPlaylists = function () {
    var self = this;
    this.renderMenu([{ id: "noop", label: "Loading playlists…" }]);
    api("GET", "/me/playlists?limit=20").then(function (r) {
      var me = self.me;
      var items = ((r && r.items) || []).filter(function (p) { return p && (p.collaborative || (me ? p.owner && p.owner.id === me : true)); })
        .slice(0, 8).map(function (p) { return { id: "pl", label: p.name, sub: p.id }; });
      if (!items.length) items = [{ id: "noop", label: "No editable playlists" }];
      items.push({ id: "back", label: "Back" });
      self.renderMenu(items);
    }).catch(function (e) {
      if (e.code === "expired") return self.showExpired();
      self.renderMenu([{ id: "noop", label: "Couldn't load playlists" }, { id: "back", label: "Back" }]);
    });
  };
  Card.prototype.menuAct = function (act, sub) {
    var self = this, t = this.track;
    if (act === "noop") return;
    if (act === "back") return this.renderMenu(this.menuItems());
    if (act === "playlist") {
      if (this.me) return this.showPlaylists();
      return api("GET", "/me").then(function (u) { self.me = u && u.id; self.showPlaylists(); }).catch(function () { self.showPlaylists(); });
    }
    this.closeMenu();
    if (act === "open") return this.openTrack();
    if (act === "open-app") return window.open("https://open.spotify.com", "_blank", "noopener");
    if (act === "connect") return this.connect();
    if (act === "disconnect") { store(K.tokens, null); this.me = null; return this.showDisconnected(); }
    if (act === "copy" && t) {
      var link = (t.external_urls && t.external_urls.spotify) || "";
      var ok = function () { self.say("Link copied", 2000); };
      var fail = function () { self.say(link || "Couldn't copy link", 5000); };
      try { navigator.clipboard.writeText(link).then(ok, fail); } catch (e) { fail(); }
      return;
    }
    if (act === "pl" && t) {
      api("POST", "/playlists/" + encodeURIComponent(sub) + "/tracks", { uris: [t.uri] })
        .then(function () { self.say("Added to playlist", 2400); })
        .catch(function () { self.say("Couldn't add to that playlist"); });
    }
  };

  Card.prototype.onClick = function (e) {
    var t = e.target.closest("button, a");
    if (!t || !this.root.contains(t)) return;
    if (t.closest(".sp-menu")) { e.preventDefault(); return this.menuAct(t.dataset.act, t.dataset.sub); }
    if (t === this.el.play) return this.togglePlay();
    if (t === this.el.add) return this.toggleSave();
    if (t === this.el.tag) return this.tagAction();
    if (t === this.el.more) { return this.el.menu.hidden ? this.openMenu() : this.closeMenu(); }
    if (t === this.el.artBtn) { if (this.track) this.openTrack(); else if (this.state === "disconnected" || this.state === "expired") this.connect(); }
  };

  /* ---------- boot ---------- */
  var card = null;
  function init(options) {
    options = options || {};
    cfg.clientId = options.clientId || cfg.clientId;
    cfg.redirectUri = options.redirectUri || cfg.redirectUri || (window.location.origin + window.location.pathname);
    var root = document.querySelector(".sp-card");
    if (!cfg.clientId || !root) return null;
    var embed = document.querySelector(".spotify iframe");
    if (embed) embed.remove();
    root.hidden = false;
    card = new Card(root);

    function finish(msg) {
      if (msg.error || !msg.code) { card.showDisconnected(); card.say("Spotify sign-in was cancelled"); return Promise.resolve(); }
      card.set("loading", { title: "Connecting", artist: "", tag: "", art: null });
      return exchangeCode(msg.code, load(K.verifier)).then(function () {
        store(K.verifier, null); store(K.state, null);
        return card.refreshNow();
      }).catch(function (e) {
        if (e.status && e.status >= 400 && e.status < 500) { card.showDisconnected(); card.say("Spotify rejected the sign-in"); }
        else card.showUnavailable("Couldn't reach Spotify");
      });
    }
    window.addEventListener("message", function (e) {
      if (e.origin !== window.location.origin || !e.data || e.data.type !== "spotify-auth") return;
      if (e.data.state !== load(K.state)) return;
      finish(e.data);
    });

    var ret = handleReturn();
    if (ret && ret.handedOff) return card;
    if (ret) { finish(ret); return card; }
    if (getTokens()) card.refreshNow(); else card.showDisconnected();
    return card;
  }

  window.SpotifyCard = { init: init, _pkceChallenge: challengeFor, _card: function () { return card; } };

  var meta = document.querySelector('meta[name="spotify-client-id"]');
  var redirect = document.querySelector('meta[name="spotify-redirect-uri"]');
  var id = meta && meta.content && meta.content.trim();
  /* the OAuth return page must handle its code even before the card is visible */
  if (id) init({ clientId: id, redirectUri: redirect && redirect.content.trim() });
}
