import Section from './Section.jsx';
import { ABOUT } from '../data/content.js';

export default function About() {
  return (
    <Section id="about" title="About CoralWatch"
      intro="An AI research project built for the people who protect reefs.">
      <dl className="about">
        {ABOUT.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
      </dl>
    </Section>
  );
}
