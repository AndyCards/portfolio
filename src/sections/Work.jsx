import Img from '../components/Img.jsx';

export default function Work() {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <div className="sec-head">
          <Img src="icon-casestudies-max.png" alt="" />
          <h2>Case Studies</h2>
        </div>
        <div className="case-grid">
          <a className="pcard" href="civio.html">
            <div className="shot">
              <Img src="card-civio-max.jpg" alt="Civio app shown on a phone over an aerial view of a neighbourhood." loading="lazy" />
            </div>
            <div className="pcard-info">
              <span className="tag" style={{ background: "var(--civio)" }}>PRODUCT Design</span>
              <div className="row">
                <div>
                  <h3>Civio</h3>
                  <p>Enabling social initiatives through a digital democracy framework</p>
                </div>
                <Img className="pic" src="icon-civio-max.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </a>
          <a className="pcard" href="fetchr.html">
            <div className="shot">
              <Img src="card-fetchr-max.jpg" alt="Fetchr app on a phone in front of a wardrobe." loading="lazy" />
            </div>
            <div className="pcard-info">
              <span className="tag dark" style={{ background: "var(--fetchr)" }}>Product Design</span>
              <div className="row">
                <div>
                  <h3>Fetchr</h3>
                  <p>Curating product discovery through conversational AI.</p>
                </div>
                <Img className="pic" src="icon-fetchr-max.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </a>
          <div className="pcard soon">
            <div className="shot">
              <Img src="card-outby.jpg" alt="Pixel-art office scene from the Out by five platformer game." loading="lazy" />
            </div>
            <div className="pcard-info">
              <span className="tag" style={{ background: "var(--outby)" }}>AI Design</span>
              <div className="row">
                <div>
                  <h3>Out by five</h3>
                  <p>A fun platformer game developed using claude</p>
                </div>
                <Img className="pic" src="icon-outby-max.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
          <a className="pcard" href="nestle.html">
            <div className="shot">
              <Img src="card-nestle-max.jpg" alt="Nestlé ordering assistant on a phone inside a grocery store." loading="lazy" />
            </div>
            <div className="pcard-info">
              <span className="tag dark" style={{ background: "var(--nestle)" }}>Conversation DESIGN</span>
              <div className="row">
                <div>
                  <h3>Nestlé Jamaica</h3>
                  <p>Helping retailers connect with the Nestlé brand and Automate the buying experience.</p>
                </div>
                <Img className="pic" src="icon-nestle-max.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </a>
          <a className="pcard" href="travello.html">
            <div className="shot">
              <Img src="card-travello-max.jpg" alt="Travello assistant on a phone inside a train carriage." loading="lazy" />
            </div>
            <div className="pcard-info">
              <span className="tag dark" style={{ background: "var(--travello)" }}>CONVERSATION Design</span>
              <div className="row">
                <div>
                  <h3>Travello</h3>
                  <p>A conversational assistant to help you book tickets and track your train, via Whatsapp!</p>
                </div>
                <Img className="pic" src="icon-travello-max.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
