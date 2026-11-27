import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Header from './components/Header';
import InteractionEffects from './components/InteractionEffects';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import NexusCaseStudy from './pages/NexusCaseStudy';

function PageFrame({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const isCaseStudy = location.pathname === '/projects/nexus-rag';
    const isNotFound = !['/', '/projects/nexus-rag'].includes(location.pathname);
    document.title = isCaseStudy
      ? 'NEXUS RAG V2 — Case Study | Mohammed Ashiq M'
      : isNotFound
        ? 'Page not found | Mohammed Ashiq M'
        : 'Mohammed Ashiq M — AI Engineer & Python Developer';
    const description = isCaseStudy
      ? 'A technical case study of NEXUS RAG V2, a local document intelligence and question-answering application.'
      : 'Mohammed Ashiq M is an aspiring AI Engineer and Python developer in Chennai, India.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [location.hash, location.pathname]);

  return <div className="page-transition">{children}</div>;
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 480);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div aria-hidden="true" className={`loader${loading ? '' : ' loader-done'}`}>
        <span className="loader-mark">a<span>.</span></span>
        <span className="loader-line"><i /></span>
      </div>
      <Header />
      <PageFrame>
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<NexusCaseStudy />} path="/projects/nexus-rag" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </PageFrame>
      <Footer />
      <BackToTop />
      <InteractionEffects />
    </>
  );
}

export default App;
