import Img from '../components/Img.jsx';

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="loop-badge">
          <span className="dot"></span>
          Available for work
        </div>
        <h1>I craft AI experiences that feel less artificial, more intelligent.</h1>
        <p>{"I’m Andy, a multi-modal designer based in India. Previously a Conversation & Voice UX Designer at Yalo AI. My work sits at the intersection of AI, UX, and language, creating intuitive experiences across chatbots, voice flows, and digital products."}</p>
        <a className="cta" href="#work">
          Check My Work
          {' '}
          <span className="cta-ico" aria-hidden="true">
            <svg className="cta-ne" viewBox="0 0 24 24">
              <path d="M 8.5 8.5 L 8.5 0 L 0 0" transform="translate(8.75 6.75)" />
              <path d="M 10.25 0 L 0 10.25" transform="translate(6.75 7)" />
            </svg>
            <svg className="cta-e" viewBox="0 0 24 24">
              <path d="M3.5 12h17M14 5.5l6.5 6.5-6.5 6.5" />
            </svg>
          </span>
        </a>
        <div className="hero-stage">
          <span className="desk-wrap">
            <Img className="desk" src="hero-desk.png" width="1100" height="1005" alt="3D illustration of Andy working at a desk with a lamp, plant and coffee." />
            <i className="tip tip-light">
              <svg className="tip-cursor" viewBox="0 0 25 24" aria-hidden="true">
                <path d="M 10.2 22.179 L 14.63 16.708 L 21.392 14.5 L 6.392 5.179 Z" fill="#fff" stroke="rgb(79,79,79)" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="tip-text">Powered by Ginger Chai ☕️ + Onion Pakoras</span>
            </i>
            <span className="dec d1">
              <Img src="dec-suitcase-max.png" alt="" aria-hidden="true" />
              <i className="tip" style={{ width: "111px" }}>
                Chasing new
                {' '}
                <br />
                places 🧳
              </i>
            </span>
            <span className="dec d2">
              <Img src="dec-vinyl-max.png" alt="" aria-hidden="true" />
              <span className="disc fx" aria-hidden="true">
                <i>
                  <b></b>
                </i>
              </span>
              <i className="tip" style={{ width: "106px" }}>
                Currently on
                {' '}
                <br />
                loop
              </i>
              <span className="spotify">
                <span className="sp-card" data-state="loading" hidden>
                  <button className="sp-art" type="button" aria-label="Open track in Spotify">
                    <img alt="" />
                  </button>
                  <span className="sp-meta">
                    <span className="sp-title">Loading</span>
                    <span className="sp-artist"></span>
                  </span>
                  <button className="sp-tag" type="button"></button>
                  <a className="sp-logo" href="https://open.spotify.com" target="_blank" rel="noopener" aria-label="Open Spotify">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                  <button className="sp-add" type="button" aria-label="Save to Your Library" aria-pressed="false" disabled>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="ring" cx="12" cy="12" r="10.5" />
                      <path className="plus" d="M12 7v10M7 12h10" />
                      <path className="check" d="M7.5 12.5l3 3 6-6.5" />
                    </svg>
                  </button>
                  <button className="sp-more" type="button" aria-label="More options" aria-haspopup="menu" aria-expanded="false">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="4.5" cy="12" r="1.9" />
                      <circle cx="12" cy="12" r="1.9" />
                      <circle cx="19.5" cy="12" r="1.9" />
                    </svg>
                  </button>
                  <button className="sp-play" type="button" aria-label="Play" aria-pressed="false">
                    <svg className="i-play" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.2v13.6a.6.6 0 0 0 .9.5l11-6.8a.6.6 0 0 0 0-1l-11-6.8a.6.6 0 0 0-.9.5z" />
                    </svg>
                    <svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="6" y="5" width="4.2" height="14" rx="1" />
                      <rect x="13.8" y="5" width="4.2" height="14" rx="1" />
                    </svg>
                  </button>
                  <span className="sp-note" role="status" aria-live="polite"></span>
                  <span className="sp-menu" role="menu" hidden></span>
                </span>
                <iframe title="Strangers by Roosevelt on Spotify" data-src="https://open.spotify.com/embed/track/6cDWbP0Hn5kXwZlMtWysTK?theme=0" width="290" height="80" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
              </span>
            </span>
            <span className="dec d3">
              <Img src="dec-coffee-max.png" alt="" aria-hidden="true" />
              <span className="steam fx" aria-hidden="true">
                <i></i>
                <i></i>
              </span>
              <span className="shim fx" aria-hidden="true"></span>
              <i className="tip" style={{ width: "98px" }}>
                Fuel. Sip.
                {' '}
                <br />
                Create ☕
              </i>
            </span>
            <span className="dec d4">
              <Img src="dec-paddle-max.png" alt="" aria-hidden="true" />
              <i className="tip" style={{ width: "108px" }}>
                Competitive
                <br />
                sometimes! 🏓
              </i>
            </span>
            <span className="dec d5">
              <Img src="dec-books-max.png" alt="" aria-hidden="true" />
              <span className="pages fx" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <i className="tip" style={{ width: "102px" }}>
                Curious by
                <br />
                {' '}
                default 🔍
              </i>
            </span>
            <span className="dec d6">
              <Img src="dec-ramen-max.png" alt="" aria-hidden="true" />
              <span className="steam fx" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="shim fx" aria-hidden="true"></span>
              <i className="tip" style={{ width: "100px" }}>
                Ramen fixes
                {' '}
                <br />
                things 🍜
              </i>
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
