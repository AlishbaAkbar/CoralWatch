import Section from './Section.jsx';
import { TECH } from '../data/content.js';

export default function Technology() {
  return (
    <Section id="technology" title="The technology behind CoralWatch"
      intro="The core of the project is image classification with deep learning. Detection and segmentation are optional modules that are being explored and are not yet part of the working system.">
      <ul className="tech">
        {TECH.map(([t, d, s]) => (
          <li key={t} className={s === 'optional' ? 'is-optional' : ''}>
            <h3>{t}</h3>
            <p>{d}</p>
            <span className="tag">{s === 'optional' ? 'Optional module, in exploration' : 'Core focus'}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
