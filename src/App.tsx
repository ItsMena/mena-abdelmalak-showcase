import { useEffect, useState } from 'react';
import Home from './site/Home';
import DepletionsPage from './pages/DepletionsPage';

const ROUTES: Record<string, () => JSX.Element> = {
  '/projects/depletions-grid': DepletionsPage,
};

function readRoute() {
  const hash = window.location.hash;
  return hash.startsWith('#/') ? hash.slice(1) : '/';
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setRoute((prev) => {
        if (prev !== next) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (route !== '/') return;
    const id = window.location.hash.slice(1);
    if (id && !id.startsWith('/')) document.getElementById(id)?.scrollIntoView();
  }, [route]);

  const Page = ROUTES[route] ?? Home;
  return <Page />;
}
