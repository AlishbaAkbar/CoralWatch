import Section from './Section.jsx';
import { CLASSES } from '../data/content.js';

export default function Classification() {
  return (
    <Section id="classification" tone="deep" title="Four coral health conditions"
      intro="Every analysed coral region is assigned to one of four categories.">
      <ul className="classes">
        {CLASSES.map(([name, key, desc]) => (
          <li key={key} className="class">
            <img src={`/images/class-${key}.webp`} alt={`${name} coral, illustrative`} loading="lazy" width="640" height="800" />
            <div className="class__body"><h3>{name}</h3><p>{desc}</p></div>
          </li>
        ))}
      </ul>
      <p className="note">Illustrative imagery.</p>
    </Section>
  );
}
