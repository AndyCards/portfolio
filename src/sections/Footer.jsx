import Img from '../components/Img.jsx';

export default function Footer() {
  return (
    <footer className="site" id="resume">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <h2>
              Since you made it till here,
              {' '}
              <em>Let’s have a chat over coffee?</em>
            </h2>
            <a className="foot-social" href="https://www.linkedin.com/in/andycardoza96/" target="_blank" rel="noopener" aria-label="LinkedIn">
              <Img src="icon-linkedin.svg" alt="" aria-hidden="true" />
            </a>
            <div className="foot-actions">
              <a className="btn-ghost" href="https://drive.google.com/file/d/1yDNy_8ufGjATDmEXXKC0JsbyICZnZfOh/view?usp=sharing" target="_blank" rel="noopener" id="resumeLink">
                Download Resume
                <svg viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M228 152v56a20 20 0 0 1-20 20H48a20 20 0 0 1-20-20v-56a12 12 0 0 1 24 0v52h152v-52a12 12 0 0 1 24 0Zm-108.49 8.49a12 12 0 0 0 17 0l40-40a12 12 0 0 0-17-17L140 123V40a12 12 0 0 0-24 0v83l-19.51-19.49a12 12 0 0 0-17 17Z" />
                </svg>
              </a>
            </div>
            <p className="foot-note">Made with coffee, curiosity, and a pinch of panic. ☕️</p>
          </div>
          <div className="laptop-stage">
            <div className="laptop">
              <span className="apple-logo" aria-hidden="true"></span>
              <Img className="sticker st1" src="sticker-cat-a-max.png" alt="" aria-hidden="true" />
              <Img className="sticker st2" src="sticker-cat-b-max.png" alt="" aria-hidden="true" />
              <Img className="sticker st3" src="sticker-astro-max.png" alt="" aria-hidden="true" />
              <Img className="sticker st4" src="sticker-pd-max.png" alt="" aria-hidden="true" />
              <Img className="cup" src="cup-max.png" alt="" aria-hidden="true" />
              <span className="steam" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
