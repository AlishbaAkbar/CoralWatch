import { NAV, CONTACT } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap footer__grid">
        <div>
          <a className="brand" href="#top">CoralWatch</a>
          <p>AI-based coral reef detection, classification and monitoring.</p>
        </div>
        <nav aria-label="Footer"><h3>Explore</h3>
          <ul>{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div><h3>Contact</h3>
          <ul>{CONTACT.map((c) => (
            <li key={c.label}>{c.href
              ? <a href={c.href} target="_blank" rel="noreferrer">{c.label}: {c.value}</a>
              : <span className="soon">{c.label}: coming soon</span>}</li>
          ))}</ul>
        </div>
      </div>
      <p className="wrap footer__legal">© {new Date().getFullYear()} CoralWatch. A university research project.</p>
    </footer>
  );
}
