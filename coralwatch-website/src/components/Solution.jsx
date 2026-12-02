import Section from './Section.jsx';
import { STEPS } from '../data/content.js';

export default function Solution() {
  return (
    <Section id="solution" tone="deep" title="From reef photo to health insight"
      intro="CoralWatch turns a folder of underwater images into a structured view of reef condition.">
      <div className="split">
        <ol className="steps">
          {STEPS.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
        </ol>
        <figure className="mock">
          <div className="mock__frame">
            <img src="/images/solution.webp" alt="Reef image with two coral regions outlined" loading="lazy" />
            <span className="box" style={{ left: '5%', top: '31%', width: '34%', height: '51%' }}><b>Healthy</b></span>
            <span className="box" style={{ left: '54%', top: '31%', width: '35%', height: '55%' }}><b>Healthy</b></span>
          </div>
          <figcaption>Illustrative mock-up of the intended output: coral regions outlined and labelled.</figcaption>
        </figure>
      </div>
    </Section>
  );
}
