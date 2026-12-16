import Nav from '../components/Nav.jsx';

export default function NotFound() {
  return (
    <>
      <Nav emoji />
      <main>
        <div className="case-wrap case-top">
          <h1 className="case-title">This page doesn’t exist.</h1>
          <p className="case-sub">The link may be old or mistyped.</p>
          <p className="case-sub"><a href="index.html">Back to the portfolio →</a></p>
        </div>
      </main>
    </>
  );
}
