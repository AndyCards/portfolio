import Img from './Img.jsx';

/** Top of a case study: back button, project icon, tags, title, one-line summary and the cover (children). */
export default function CaseTop({ icon, tags, title, subtitle, children }) {
  return (
    <div className="case-wrap case-top">
      <a className="back-btn" href="index.html#work" aria-label="Back to work">‹</a>
      <Img className="case-icon" src={icon} alt="" />
      <div className="eyebrows">
        {tags.map((t) => <b key={t}>{t}</b>)}
      </div>
      <h1 className="case-title">{title}</h1>
      <p className="case-sub">{subtitle}</p>
      {children}
    </div>
  );
}
