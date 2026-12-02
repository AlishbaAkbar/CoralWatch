import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, DemoTag, Spinner, ErrorState, Badge } from '../components/common/ui.jsx';
import useAsync from '../components/common/useAsync.js';
import { getModels } from '../services/api.js';
import { CLASSES } from '../data/mock.js';

const KEYS = ['accuracy', 'precision', 'recall', 'f1'];
export default function Models() {
  const { loading, error, data, retry } = useAsync(getModels);
  const [sel, setSel] = useState('resnet50');
  if (loading) return <Spinner label="Loading models" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  const cmp = KEYS.map((k) => ({ metric: k === 'f1' ? 'F1-score' : k[0].toUpperCase() + k.slice(1), ResNet50: data.metrics.resnet50[k], ViT: data.metrics.vit[k] }));
  const cm = data.confusion[sel], max = Math.max(...cm.flat());
  return (
    <>
      <p className="notice">All metrics on this page are illustrative. No model has been trained or evaluated yet.</p>
      <div className="grid2">{data.models.map((m) => (
        <Card key={m.id} title={m.name} tag={<Badge tone="warn">{m.status}</Badge>}>
          <p className="muted">{m.type}. {m.notes}</p>
          <dl className="meta">{KEYS.map((k) => <div key={k}><dt>{k === 'f1' ? 'F1-score' : k}</dt><dd>{data.metrics[m.id][k].toFixed(2)} <DemoTag>illustrative</DemoTag></dd></div>)}</dl>
        </Card>))}
      </div>
      <div className="grid2">
        <Card title="Model comparison" tag={<DemoTag>Illustrative</DemoTag>}>
          <div className="chart"><ResponsiveContainer><BarChart data={cmp}><CartesianGrid stroke="#e3ecec" vertical={false} /><XAxis dataKey="metric" tickLine={false} axisLine={false} />
            <YAxis domain={[0, 1]} width={32} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Bar dataKey="ResNet50" fill="#0e4650" /><Bar dataKey="ViT" fill="#2ec4b6" /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Confusion matrix" tag={<DemoTag>Illustrative</DemoTag>}>
          <div className="tabs" role="tablist">{data.models.map((m) => <button key={m.id} role="tab" aria-selected={sel === m.id} onClick={() => setSel(m.id)}>{m.name}</button>)}</div>
          <div className="cm"><span />{CLASSES.map((c) => <b key={c}>{c}</b>)}
            {cm.map((row, i) => [<b key={`r${i}`}>{CLASSES[i]}</b>, ...row.map((v, j) => <span key={`${i}${j}`} style={{ background: `rgba(14,124,134,${0.08 + (v / max) * 0.8})`, color: v / max > 0.5 ? '#fff' : '#04131c' }}>{v}</span>)])}</div>
          <p className="muted">Rows: true class. Columns: predicted class.</p>
        </Card>
      </div>
      <Card title="Training run history" tag={<DemoTag />}>
        <div className="scroll"><table><thead><tr><th>Run</th><th>Model</th><th>Epochs</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>{data.runs.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.model}</td><td>{r.epochs}</td><td>{r.date}</td><td><Badge>{r.status}</Badge></td></tr>)}</tbody></table></div>
      </Card>
    </>
  );
}
