import { useMemo, useState } from 'react';
import { Card, DemoTag, Spinner, ErrorState, Empty, Badge } from '../components/common/ui.jsx';
import useAsync from '../components/common/useAsync.js';
import { getHistory } from '../services/api.js';
import { CLASSES, MODELS } from '../data/mock.js';

const PER = 8;
export default function History() {
  const { loading, error, data, retry } = useAsync(getHistory);
  const [f, setF] = useState({ q: '', cat: '', model: '', status: '', from: '', to: '' });
  const [page, setPage] = useState(1), [sel, setSel] = useState(null);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setPage(1); };
  const rows = useMemo(() => (data || []).filter((r) =>
    (!f.q || r.file.includes(f.q) || r.id.toLowerCase().includes(f.q.toLowerCase())) && (!f.cat || r.category === f.cat) &&
    (!f.model || r.model === f.model) && (!f.status || r.status === f.status) && (!f.from || r.date >= f.from) && (!f.to || r.date <= f.to)), [data, f]);
  if (loading) return <Spinner label="Loading history" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  const pages = Math.max(1, Math.ceil(rows.length / PER)), shown = rows.slice((page - 1) * PER, page * PER);
  return (
    <Card title="Past analyses" tag={<DemoTag />}>
      <div className="filters">
        <input type="search" placeholder="Search file or ID" aria-label="Search" value={f.q} onChange={set('q')} />
        <select aria-label="Category" value={f.cat} onChange={set('cat')}><option value="">All categories</option>{CLASSES.map((c) => <option key={c}>{c}</option>)}</select>
        <select aria-label="Model" value={f.model} onChange={set('model')}><option value="">All models</option>{MODELS.map((m) => <option key={m.id}>{m.name}</option>)}</select>
        <select aria-label="Status" value={f.status} onChange={set('status')}><option value="">All statuses</option><option>Completed</option><option>Failed</option></select>
        <input type="date" aria-label="From date" value={f.from} onChange={set('from')} /><input type="date" aria-label="To date" value={f.to} onChange={set('to')} />
      </div>
      {rows.length === 0 ? <Empty title="No analyses match" hint="Change or clear the filters." /> : (
        <div className="scroll"><table><thead><tr><th>ID</th><th>Image</th><th>Date</th><th>Category</th><th>Confidence</th><th>Model</th><th>Status</th><th /></tr></thead>
          <tbody>{shown.map((r) => (<tr key={r.id}><td>{r.id}</td><td>{r.file}</td><td>{r.date}</td><td>{r.status === 'Failed' ? '—' : r.category}</td>
            <td>{r.status === 'Failed' ? '—' : `${Math.round(r.confidence * 100)}%`}</td><td>{r.model}</td><td><Badge tone={r.status === 'Failed' ? 'warn' : 'ok'}>{r.status}</Badge></td>
            <td><button className="btn btn--sm" onClick={() => setSel(r)}>View details</button></td></tr>))}</tbody></table></div>)}
      <div className="pager"><span>{rows.length} results</span>
        <button className="btn btn--sm" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {pages}</span>
        <button className="btn btn--sm" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button></div>
      {sel && (<div className="modal" role="dialog" aria-modal="true" aria-label="Analysis details" onClick={() => setSel(null)}>
        <div className="modal__box" onClick={(e) => e.stopPropagation()}><h2>{sel.id}</h2>
          <dl className="meta">{Object.entries({ Image: sel.file, Date: sel.date, Model: sel.model, Status: sel.status, Category: sel.status === 'Failed' ? 'No result' : sel.category }).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="muted">Sample record for UI development.</p><button className="btn btn--solid" onClick={() => setSel(null)} autoFocus>Close</button></div></div>)}
    </Card>
  );
}
