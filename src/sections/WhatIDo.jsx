import Img from '../components/Img.jsx';

export default function WhatIDo() {
  return (
    <section className="sec glow-soft">
      <div className="wrap">
        <div className="sec-head">
          <Img src="icon-laptop-max.png" alt="" />
          <h2>What I’ve worked on</h2>
        </div>
        <div className="notes">
          <div className="note n1">
            <Img className="pin" src="pin-max.png" alt="" aria-hidden="true" />
            <span className="num">01</span>
            <div className="inner">
              <h3>Mobile Design</h3>
              <p>I create clean, looking UI for mobile interfaces.</p>
            </div>
          </div>
          <div className="note n2">
            <Img className="pin" src="pin-max.png" alt="" aria-hidden="true" />
            <span className="num">02</span>
            <div className="inner">
              <h3>Conversation Design</h3>
              <p>I design dialogue flows and responses that help users complete tasks.</p>
            </div>
          </div>
          <div className="note n3">
            <Img className="pin" src="pin-max.png" alt="" aria-hidden="true" />
            <span className="num">03</span>
            <div className="inner">
              <h3>Prompt Engineering</h3>
              <p>I design prompts with the right context, constraints, intent and guardrails.</p>
            </div>
          </div>
          <div className="note n4">
            <Img className="pin" src="pin-max.png" alt="" aria-hidden="true" />
            <span className="num">04</span>
            <div className="inner">
              <h3>AI Coding (W.I.P)</h3>
              <p>I use AI to turn ideas into working prototypes, faster.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
