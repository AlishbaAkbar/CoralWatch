export const DemoTag = ({ children = 'Sample data' }) => <span className="demo">{children}</span>;
export const Badge = ({ tone = 'neutral', children }) => <span className={`badge badge--${tone}`}>{children}</span>;
export const Spinner = ({ label = 'Loading' }) => <div className="state" role="status"><span className="spin" />{label}</div>;
export const ErrorState = ({ message, onRetry }) => (
  <div className="state state--err" role="alert"><p>{message}</p>{onRetry && <button className="btn" onClick={onRetry}>Try again</button>}</div>
);
export const Empty = ({ title, hint }) => <div className="state"><strong>{title}</strong><p>{hint}</p></div>;
export const Card = ({ title, tag, children, className = '' }) => (
  <section className={`card ${className}`}>{title && <header className="card__h"><h2>{title}</h2>{tag}</header>}{children}</section>
);
