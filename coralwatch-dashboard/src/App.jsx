import { useEffect, useState } from 'react';
import Shell from './components/layout/Shell.jsx';
import Overview from './pages/Overview.jsx';
import Analysis from './pages/Analysis.jsx';
import History from './pages/History.jsx';
import Models from './pages/Models.jsx';

export const ROUTES = [
  { path: 'overview', label: 'Overview', icon: 'LayoutDashboard', el: Overview },
  { path: 'analysis', label: 'AI Analysis', icon: 'ScanSearch', el: Analysis },
  { path: 'history', label: 'Analysis History', icon: 'History', el: History },
  { path: 'models', label: 'Model Management', icon: 'Cpu', el: Models },
];
const current = () => ROUTES.find((r) => r.path === location.hash.slice(2)) || ROUTES[0];

export default function App() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const on = () => { setRoute(current()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const Page = route.el;
  return <Shell route={route}><Page /></Shell>;
}
