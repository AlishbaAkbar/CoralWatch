import Section from './Section.jsx';
import { COMPARE, DIRECTIONS } from '../data/content.js';

export default function Research() {
  return (
    <Section id="research" title="Research and innovation"
      intro="CoralWatch is a research project. It asks how well different deep learning architectures assess coral health, and does not assume the answer in advance.">
      <div className="split split--even">
        <div className="compare">
          {COMPARE.map(([t, d]) => (<article key={t}><h3>{t}</h3><p>{d}</p></article>))}
          <p className="note">No performance results are claimed here. The comparison is ongoing.</p>
        </div>
        <ul className="directions" aria-label="Research directions">
          {DIRECTIONS.map((d) => <li key={d}>{d}</li>)}
        </ul>
      </div>
    </Section>
  );
}
