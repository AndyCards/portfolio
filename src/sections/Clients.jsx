import Img from '../components/Img.jsx';

export default function Clients() {
  return (
    <section className="clients">
      <div className="wrap">
        <h2>Companies I’ve worked with 🚀</h2>
      </div>
      <div className="logo-marquee">
        <div className="logo-track">
          <div className="logo-row">
            <Img src="logo-icici.png" alt="ICICI Bank" />
            <Img className="tall" src="logo-nespresso.png" alt="Nespresso" />
            <Img src="logo-nestle.png" alt="Nestlé" />
            <Img className="tall" src="logo-bowen.png" alt={"Bowen & Bowen"} />
            <Img className="tall" src="logo-cocacola.png" alt="Coca-Cola HBC" />
          </div>
          <div className="logo-row" aria-hidden="true">
            <Img src="logo-icici.png" alt="" />
            <Img className="tall" src="logo-nespresso.png" alt="" />
            <Img src="logo-nestle.png" alt="" />
            <Img className="tall" src="logo-bowen.png" alt="" />
            <Img className="tall" src="logo-cocacola.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
