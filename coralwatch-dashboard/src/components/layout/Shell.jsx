import { useState } from 'react';
import * as Icons from 'lucide-react';
import { ROUTES } from '../../App.jsx';

export default function Shell({ route, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <div className={`app ${collapsed ? 'is-collapsed' : ''}`}>
      <aside className={`side ${mobile ? 'is-open' : ''}`} aria-label="Sidebar">
        <div className="side__top"><span className="logo">{collapsed ? 'C' : 'CoralWatch'}</span>
          <button className="icon d-only" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? <Icons.PanelLeftOpen size={18} /> : <Icons.PanelLeftClose size={18} />}</button></div>
        <nav>{ROUTES.map((r) => { const I = Icons[r.icon]; return (
          <a key={r.path} href={`#/${r.path}`} title={r.label} aria-current={route.path === r.path ? 'page' : undefined} onClick={() => setMobile(false)}>
            <I size={18} /><span>{r.label}</span></a>); })}</nav>
        <div className="side__user"><span className="avatar">AA</span><span>Alishba A.<small>Researcher (sample)</small></span></div>
      </aside>
      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
      <div className="main">
        <header className="top">
          <button className="icon m-only" onClick={() => setMobile(true)} aria-label="Open navigation"><Icons.Menu size={20} /></button>
          <div><p className="crumb">CoralWatch / {route.label}</p><h1>{route.label}</h1></div>
          <div className="top__r">
            <button className="btn btn--solid" onClick={() => (location.hash = '#/analysis')}><Icons.Plus size={16} />New analysis</button>
            <div className="menu-wrap">
              <button className="avatar" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>AA</button>
              {menu && <div className="menu" role="menu"><p>Signed in (frontend demo)</p><a role="menuitem" href="#/overview" onClick={() => setMenu(false)}>Go to overview</a></div>}
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
