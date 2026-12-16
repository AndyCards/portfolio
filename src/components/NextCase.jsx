import Img from './Img.jsx';

/** The "Next case study" link at the bottom of each case study. */
export default function NextCase({ href, title, icon }) {
  return (
    <div className="case-wrap next-wrap">
      <a className="next-link" href={href}>
        <div>
          <span>Next case study</span>
          <h3>{title}</h3>
        </div>
        <Img src={icon} alt="" />
        <span className="arr" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
