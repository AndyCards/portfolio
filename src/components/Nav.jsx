import Img from './Img.jsx';

// The little stars that twinkle inside the Copy Email button.
const STARS = [
  { "--x": "8%", "--y": "30%", "--s": "1.3px", "--d": "3.2s", "--dl": "-.4s" },
  { "--x": "17%", "--y": "74%", "--s": "1px", "--d": "4.6s", "--dl": "-2.1s" },
  { "--x": "27%", "--y": "18%", "--s": "1.6px", "--d": "5.3s", "--dl": "-3.3s" },
  { "--x": "36%", "--y": "82%", "--s": "1px", "--d": "3.8s", "--dl": "-1.2s" },
  { "--x": "46%", "--y": "12%", "--s": "1.2px", "--d": "4.1s", "--dl": "-.9s" },
  { "--x": "55%", "--y": "88%", "--s": "1.5px", "--d": "5.9s", "--dl": "-4.4s" },
  { "--x": "64%", "--y": "22%", "--s": "1px", "--d": "3.5s", "--dl": "-2.6s" },
  { "--x": "72%", "--y": "70%", "--s": "1.4px", "--d": "4.8s", "--dl": "-.2s" },
  { "--x": "81%", "--y": "16%", "--s": "1.2px", "--d": "5.5s", "--dl": "-3.7s" },
  { "--x": "89%", "--y": "58%", "--s": "1.7px", "--d": "4.3s", "--dl": "-1.8s" },
  { "--x": "95%", "--y": "84%", "--s": "1px", "--d": "3.9s", "--dl": "-2.9s" },
  { "--x": "4%", "--y": "62%", "--s": "1px", "--d": "5.1s", "--dl": "-1.5s" },
];
const SPARKS = [
  { hov: false, style: { "--x": "22%", "--y": "34%", "--z": "8px", "--d": "7.4s", "--dl": "-1s" } },
  { hov: false, style: { "--x": "68%", "--y": "60%", "--z": "9px", "--d": "9.1s", "--dl": "-5s" } },
  { hov: false, style: { "--x": "90%", "--y": "26%", "--z": "7px", "--d": "8.2s", "--dl": "-3s" } },
  { hov: true, style: { "--x": "46%", "--y": "70%", "--z": "8px", "--d": "3.6s", "--dl": "-.6s" } },
  { hov: true, style: { "--x": "12%", "--y": "20%", "--z": "7px", "--d": "4.2s", "--dl": "-2s" } },
];

const MAILBOX_PATHS = [
  ['M 3.75 0 L 0 0', 'translate(5.25 14.25)'],
  ['M 0 11.25 L 0 0 L 3 0', 'translate(15 2.25)'],
  ['M 14.625 10.5 L 14.625 4.875 C 14.625 2.183 12.442 0 9.75 0 L 0 0 C 2.692 0 4.875 2.183 4.875 4.875 L 4.875 11.25 L 13.875 11.25 C 14.289 11.25 14.625 10.914 14.625 10.5 Z', 'translate(7.125 6)'],
  ['M 9.75 15 L 9.75 11.25 L 0.75 11.25 C 0.336 11.25 0 10.914 0 10.5 L 0 4.875 C 0 2.183 2.183 0 4.875 0', 'translate(2.25 6)'],
];
const ENVELOPE = '\u2709\ufe0f';

function Mailbox({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      {MAILBOX_PATHS.map(([d, transform]) => <path key={d} d={d} transform={transform} />)}
    </svg>
  );
}

/** The Copy Email pill. behaviours/copyEmail.js wires up the click. `emoji` swaps the drawn mailbox for the envelope emoji. */
export function CopyEmailButton({ emoji = false }) {
  return (
    <button className="copy-btn" id="copyEmail" type="button">
      <span className="sheen" aria-hidden="true"></span>
      <span className="stars" aria-hidden="true">
        {STARS.map((style, i) => <i key={i} style={style}></i>)}
        {SPARKS.map((s, i) => <b key={i} className={s.hov ? 'hov' : undefined} style={s.style}></b>)}
      </span>
      <span className="ico ico-l" aria-hidden="true">{emoji ? ENVELOPE : <Mailbox />}</span>
      <span className="lbl">Copy Email</span>
      <span className="ico ico-r" aria-hidden="true">
        {emoji ? <span className="i-mail">{ENVELOPE}</span> : <Mailbox className="i-mail" />}
        <svg className="i-ok" viewBox="0 0 24 24">
          <path d="M7 10v12" />
          <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
        </svg>
      </span>
    </button>
  );
}

/** Sticky pill navigation, shared by every page. On the home page the links scroll within the page. */
export default function Nav({ home = false, emoji = false }) {
  const base = home ? '' : 'index.html';
  return (
    <div className="nav-shell">
      <div className="wrap">
        <nav className="nav home-nav">
          <a className="brand" href="index.html">
            <Img src="brand-face-max.png" alt="" />
            <span>Andy Cardoza</span>
          </a>
          <div className="nav-links" id="navLinks">
            <a href={`${base}#work`}>Work</a>
            <a href={`${base}#about`}>About Me</a>
            <a href={`${base}#resume`}>Resume</a>
          </div>
          <CopyEmailButton emoji={emoji} />
          <button className="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
        </nav>
      </div>
    </div>
  );
}
