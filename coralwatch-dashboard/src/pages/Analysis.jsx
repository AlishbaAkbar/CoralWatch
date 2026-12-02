import { useState, useRef, useEffect } from 'react';
import { Upload, Check } from 'lucide-react';
import { Card, DemoTag, Spinner, ErrorState, Badge } from '../components/common/ui.jsx';
import { runAnalysis } from '../services/api.js';
import { MODELS, CLASSES, COLORS } from '../data/mock.js';

const OK = ['image/jpeg', 'image/png', 'image/webp'], MAX = 10 * 1024 * 1024;
const STEPS = ['Upload', 'Configure', 'Analyze', 'Results'];
const PRE = ['Colour correction', 'Contrast enhancement', 'Resize to 224×224'];

export default function Analysis() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState(null), [url, setUrl] = useState(''), [err, setErr] = useState(''), [drag, setDrag] = useState(false);
  const [cfg, setCfg] = useState({ model: MODELS[0].name, type: 'Classification', pre: [PRE[0], PRE[2]] });
  const [state, setState] = useState({ busy: false, error: '', result: null });
  const input = useRef();
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const pick = (f) => {
    if (!f) return;
    if (!OK.includes(f.type)) return setErr('Unsupported format. Use JPG, PNG or WebP.');
    if (f.size > MAX) return setErr('File is larger than 10 MB. Choose a smaller image.');
    setErr(''); setFile(f); setUrl(URL.createObjectURL(f));
  };
  const run = async () => {
    setStep(2); setState({ busy: true, error: '', result: null });
    try { const result = await runAnalysis(file, cfg); setState({ busy: false, error: '', result }); setStep(3); }
    catch { setState({ busy: false, error: 'Analysis failed. Check the image and try again.', result: null }); }
  };
  const reset = () => { setStep(0); setFile(null); setUrl(''); setState({ busy: false, error: '', result: null }); };
  const exportReport = () => {
    const blob = new Blob([JSON.stringify({ demonstration: true, ...state.result }, null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'coralwatch-report-demo.json' });
    a.click(); URL.revokeObjectURL(a.href);
  };
  const togglePre = (p) => setCfg({ ...cfg, pre: cfg.pre.includes(p) ? cfg.pre.filter((x) => x !== p) : [...cfg.pre, p] });
  const model = MODELS.find((m) => m.name === cfg.model);

  return (
    <>
      <ol className="steps" aria-label="Progress">{STEPS.map((s, i) => (
        <li key={s} className={i === step ? 'is-now' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}><span>{i < step ? <Check size={14} /> : i + 1}</span>{s}</li>))}</ol>

      {step === 0 && (
        <Card title="Upload image">
          <div className={`drop ${drag ? 'is-drag' : ''} ${err ? 'is-err' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}>
            {url ? <img src={url} alt="Selected upload preview" /> : <><Upload size={28} /><p>Drag an underwater reef image here</p></>}
            <button className="btn" onClick={() => input.current.click()}>{file ? 'Choose a different image' : 'Browse files'}</button>
            <input ref={input} type="file" accept={OK.join(',')} hidden onChange={(e) => pick(e.target.files[0])} />
            <small>JPG, PNG or WebP, up to 10 MB</small>
          </div>
          {err && <p className="field-err" role="alert">{err}</p>}
          {file && <p className="muted">{file.name} · {Math.round(file.size / 1024)} KB</p>}
          <div className="actions"><button className="btn btn--solid" disabled={!file} onClick={() => setStep(1)}>Continue</button></div>
        </Card>
      )}

      {step === 1 && (
        <Card title="Configure analysis">
          <div className="form">
            <label>Model<select value={cfg.model} onChange={(e) => setCfg({ ...cfg, model: e.target.value })}>{MODELS.map((m) => <option key={m.id}>{m.name}</option>)}</select></label>
            <p className="muted">{model.type}. {model.notes} <Badge tone="warn">{model.status}</Badge> Results below use sample output, not a trained model.</p>
            <fieldset><legend>Analysis type</legend>
              <label className="check"><input type="radio" checked readOnly />Classification</label>
              <label className="check is-off"><input type="radio" disabled />Detection <Badge>Planned</Badge></label>
              <label className="check is-off"><input type="radio" disabled />Segmentation <Badge>Planned</Badge></label></fieldset>
            <fieldset><legend>Preprocessing</legend>{PRE.map((p) => (
              <label className="check" key={p}><input type="checkbox" checked={cfg.pre.includes(p)} onChange={() => togglePre(p)} />{p}</label>))}</fieldset>
          </div>
          <div className="actions"><button className="btn" onClick={() => setStep(0)}>Back</button><button className="btn btn--solid" onClick={run}>Run analysis</button></div>
        </Card>
      )}

      {step === 2 && (
        <Card title="Analyzing">
          <div className="split"><img className="preview" src={url} alt="Image being analyzed" />
            {state.busy ? <Spinner label="Running analysis…" /> : <ErrorState message={state.error} onRetry={run} />}</div>
        </Card>
      )}

      {step === 3 && state.result && (
        <Card title="Results" tag={<DemoTag>Demonstration result, not a real prediction</DemoTag>}>
          <div className="split">
            <img className="preview" src={url} alt="Analyzed reef" />
            <div>
              <p className="muted">Predicted category</p>
              <p className="big"><i className="dot" style={{ background: COLORS[state.result.category] }} />{state.result.category}</p>
              <p className="muted">Confidence {(state.result.confidence * 100).toFixed(0)}%</p>
              <div className="bars">{CLASSES.map((c) => (
                <div key={c}><span>{c}</span><div className="bar"><i style={{ width: `${state.result.probabilities[c] * 100}%`, background: COLORS[c] }} /></div><b>{(state.result.probabilities[c] * 100).toFixed(0)}%</b></div>))}</div>
              <dl className="meta">{Object.entries({ File: state.result.meta.file, Model: state.result.meta.model, Type: state.result.meta.type, Preprocessing: state.result.meta.preprocessing.join(', ') || 'None' }).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          </div>
          <div className="actions"><button className="btn" onClick={reset}>Analyze another</button><button className="btn btn--solid" onClick={exportReport}>Download report (JSON)</button></div>
        </Card>
      )}
    </>
  );
}
