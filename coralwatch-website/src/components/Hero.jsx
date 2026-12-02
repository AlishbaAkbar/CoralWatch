import Button from './Button.jsx';

const BADGES = ['Artificial Intelligence', 'Computer Vision', 'Marine Conservation'];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <img className="hero__img" src="/images/hero.webp" srcSet="/images/hero-sm.webp 900w, /images/hero.webp 2000w" sizes="100vw"
        alt="Colourful coral reef with soft pink and orange corals, schooling fish and a sea turtle" fetchpriority="high" />
      <div className="hero__scrim" />
      <div className="wrap hero__content">
        <h1 id="hero-title">
          <span>See Beneath the Surface.</span> <span>Protect What Lies Below.</span>
        </h1>
        <p className="hero__text">CoralWatch uses computer vision and deep learning to read underwater reef images and classify coral health, helping researchers monitor reefs faster and more consistently.</p>
        <div className="hero__cta">
          <Button href="#technology" variant="ghost">Explore Our Technology</Button>
          <Button href={import.meta.env.VITE_DASHBOARD_URL || 'http://localhost:5174'} variant="solid">Launch Dashboard</Button>
        </div>
        {/* <ul className="badges" aria-label="Focus areas">
          {BADGES.map((b) => <li key={b}>{b}</li>)}
        </ul> */}
      </div>
    </section>
  );
}
