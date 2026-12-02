import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, DemoTag, Spinner, ErrorState, Badge } from '../components/common/ui.jsx';
import useAsync from '../components/common/useAsync.js';
import { getOverview } from '../services/api.js';
import { COLORS } from '../data/mock.js';

export default function Overview() {
  const { loading, error, data, retry } = useAsync(getOverview);
  if (loading) return <Spinner label="Loading overview" />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  return (
    <>
      <div className="banner" style={{ backgroundImage: 'linear-gradient(90deg,rgba(4,19,28,.92),rgba(4,19,28,.35)),url(/reef.webp)' }}>
        <div><h2>Analyze a new reef image</h2><p>Upload a photo, choose a model and review the health classification.</p></div>
        <a className="btn btn--solid" href="#/analysis">Start analysis</a>
      </div>
      <div className="stats">
        <div className="stat"><span>Images analyzed</span><strong>{data.totalImages}</strong><DemoTag /></div>
        {data.distribution.map((d) => (
          <div className="stat" key={d.name}><span><i className="dot" style={{ background: COLORS[d.name] }} />{d.name}</span><strong>{d.value}%</strong></div>
        ))}
      </div>
      <div className="grid2">
        <Card title="Health distribution" tag={<DemoTag />}>
          <div className="chart"><ResponsiveContainer>
            <PieChart><Pie data={data.distribution} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="85%" paddingAngle={2} stroke="none">
              {data.distribution.map((d) => <Cell key={d.name} fill={COLORS[d.name]} />)}</Pie><Tooltip formatter={(v) => `${v}%`} /></PieChart>
          </ResponsiveContainer></div>
        </Card>
        <Card title="Analysis trend" tag={<DemoTag />}>
          <div className="chart"><ResponsiveContainer>
            <AreaChart data={data.trend}><CartesianGrid stroke="#e3ecec" vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><YAxis width={30} tickLine={false} axisLine={false} />
              <Tooltip /><Area dataKey="analyses" stroke="#0e7c86" fill="#2ec4b6" fillOpacity={0.22} strokeWidth={2} /></AreaChart>
          </ResponsiveContainer></div>
        </Card>
      </div>
      <div className="grid2">
        <Card title="Recent reef surveys" tag={<DemoTag />}>
          <ul className="list">{data.surveys.map((s) => <li key={s.site}><strong>{s.site}</strong><span>{s.date}</span><span>{s.images} images</span></li>)}</ul>
        </Card>
        <Card title="Alerts">
          <ul className="list">{data.alerts.map((a) => <li key={a.id}><Badge tone={a.level === 'warn' ? 'warn' : 'neutral'}>{a.level === 'warn' ? 'Attention' : 'Note'}</Badge><span>{a.text}</span></li>)}</ul>
        </Card>
      </div>
    </>
  );
}
