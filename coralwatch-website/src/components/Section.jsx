export default function Section({ id, title, intro, children, tone = 'base' }) {
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section__head">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className="lede">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
