import Img from '../components/Img.jsx';

export default function About() {
  return (
    <section className="sec glow" id="about">
      <canvas className="dot-field" aria-hidden="true"></canvas>
      <div className="wrap">
        <div className="sec-head">
          <Img src="icon-beyond-max.png" alt="" />
          <h2>Beyond the office desk</h2>
        </div>
        <div className="fridge-stage">
          <Img className="fridge" src="fridge.png" alt="" aria-hidden="true" />
          <Img className="hang l" src="plant-hang-a.png" alt="" aria-hidden="true" />
          <Img className="hang r" src="plant-hang-b.png" alt="" aria-hidden="true" />
          <Img className="pot" src="plant-pot.png" alt="" aria-hidden="true" />
          <Img className="sticker s1" src="dec-shell.png" alt="" aria-hidden="true" />
          <Img className="sticker s2" src="dec-star.png" alt="" aria-hidden="true" />
          <Img className="sticker s3" src="dec-palm.png" alt="" aria-hidden="true" />
          <figure className="polaroid p1">
            <div className="flip">
              <div className="face front">
                <Img src="ph-art-max.jpg" alt="Andy at the Bangalore Art Festival." loading="lazy" />
                <figcaption>Catching up on Blr Art Festival '24</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Bangalore, Karnataka</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p2">
            <div className="flip">
              <div className="face front">
                <Img src="ph-kolkata-max.jpg" alt="Yellow taxis on a Kolkata street." loading="lazy" />
                <figcaption>Wandering through city streets</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Kolkata, West Bengal</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p3">
            <div className="flip">
              <div className="face front">
                <Img src="ph-snow-max.jpg" alt="Andy in the snow in a yellow jacket." loading="lazy" />
                <figcaption>Making memories in the snow</figcaption>
              </div>
              <div className="face back">
                <span className="place">{"📍Gulmarg, J&K"}</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p4">
            <div className="flip">
              <div className="face front">
                <Img src="ph-hampi-max.jpg" alt="Andy sitting on temple steps in Hampi." loading="lazy" />
                <figcaption>One for 'the gram'</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Hampi, Karnataka</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p5">
            <div className="flip">
              <div className="face front">
                <Img src="ph-jaipur-max.jpg" alt="Andy posing in front of Patrika Gate in Jaipur." loading="lazy" />
                <figcaption>Travel keeps me grounded.</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Jaipur, Rajasthan</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p6">
            <div className="flip">
              <div className="face front">
                <Img src="ph-ramen-max.jpg" alt="Three bowls of ramen on a counter." loading="lazy" />
                <figcaption>Ramen Paglu</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Bangalore, Karnataka</span>
              </div>
            </div>
          </figure>
          <figure className="polaroid p7 wide">
            <div className="flip">
              <div className="face front">
                <Img src="ph-trek-max.jpg" alt="Sunset over a city seen from a hilltop." loading="lazy" />
                <figcaption>Impromptu treks!</figcaption>
              </div>
              <div className="face back">
                <span className="place">📍Kailasagiri, Andhra Pradesh</span>
              </div>
            </div>
          </figure>
          <div className="note-yellow nY">
            <span className="ny-shadow" aria-hidden="true"></span>
            <svg className="ny-paper" viewBox="0 0 400 520" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="ny-g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF1A3" />
                  <stop offset="18%" stopColor="#FFF6BF" />
                  <stop offset="100%" stopColor="#FFF0A0" />
                </linearGradient>
                <linearGradient id="ny-g2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF8C8" />
                  <stop offset="100%" stopColor="#F4D968" />
                </linearGradient>
              </defs>
              <path fill="url(#ny-g1)" d="M20 18 L380 18 L380 498 C260 506 140 510 20 502 Z" />
              <path fill="url(#ny-g2)" d="M317 496 C335 466 362 438.5 380 434.5 L380 492 C357 494.5 338.5 495 317 496 Z" style={{ opacity: ".3" }} />
            </svg>
            <p className="ny-text">Hey! This is Andy here. 👋🏽 I've been a designer for the past 3 years. I'm into honest conversations, noticing tiny details that people miss and crafting solutions that make life easier.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
