import Img from '../components/Img.jsx';

export default function People() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head sm">
          <Img src="icon-people-max.png" alt="" />
          <h2>People I’ve worked with</h2>
        </div>
        <div className="quotes">
          <figure className="quote-card">
            <p>I had the pleasure of working with Andy for over two years, during which she successfully led several conversational UX design projects within our team. In her role, she created conversational agents from end to end, from design to final implementation, ensuring deadlines were met with quality. She met the challenges presented to her in an adaptable and proactive way, particularly when we ventured into integrating artificial intelligence into our solutions. I recommend Andy for any UX design project, especially in conversational interfaces. Her ability to problem-solve, and adapt to new technologies is invaluable.</p>
            <footer>
              <span className="person">
                Mariana Flores — UX Manager
                {' '}
                <span style={{ fontWeight: "400", opacity: ".6" }}>(Managed me directly)</span>
              </span>
              <span className="company">Yalo AI</span>
            </footer>
          </figure>
          <figure className="quote-card">
            <p>I had the opportunity of working closely with Andria during multiple product cycles. She takes full ownership of her projects, ensuring that every detail is thought through before it even reaches testing. She consistently ran her own quality checks and caught edge cases early, which meant fewer design-related bugs for me to log and follow up on. Her approach saved me a lot of time and made our workflows so much smoother.</p>
            <footer>
              <span className="person">
                Tripti Shettigar — QA Engineer
                {' '}
                <span style={{ fontWeight: "400", opacity: ".6" }}>(We worked in a team)</span>
              </span>
              <span className="company">Yalo AI</span>
            </footer>
          </figure>
        </div>
      </div>
    </section>
  );
}
