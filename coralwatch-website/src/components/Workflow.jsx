import Section from './Section.jsx';
import { PIPELINE } from '../data/content.js';

export default function Workflow() {
  return (
    <Section id="how-it-works" tone="deep" title="How it works"
      intro="The image-analysis pipeline, from raw photograph to report.">
      <ol className="pipe">
        {PIPELINE.map(([t, d], i) => (
          <li key={t}>
            <span className="pipe__dot" aria-hidden="true" />
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <p className="pipe__optional">Optional, in exploration: coral detection and segmentation between preprocessing and classification.</p>
    </Section>
  );
}
