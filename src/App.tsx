import { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Starfield from './components/Starfield';
import Frame from './components/Frame';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Loader from './components/Loader';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SmoothScroll />
      <Starfield />
      <Frame />
      <Cursor />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {loading && <Loader onDone={done} />}
    </>
  );
}
