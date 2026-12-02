import Section from './Section.jsx';
import { THREATS } from '../data/content.js';

export default function Problem() {
  return (
    <Section id="problem" title="Reefs are small in area, and enormous in value"
      intro="Coral reefs cover a very small share of the ocean floor, yet are commonly cited as home to roughly a quarter of marine species. They are under pressure from several directions at once.">
      <ul className="threats">
        {THREATS.map(([t, d]) => (
          <li key={t}><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ul>
    </Section>
  );
}
