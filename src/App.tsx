import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const PortfolioPage = lazy(() => import('@/pages/PortfolioPage'));
const AiPage = lazy(() => import('@/pages/AiPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#3f0002',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#e5c158',
        fontFamily: "'Montserrat', sans-serif",
        letterSpacing: '2px',
        fontSize: '0.85rem',
        textTransform: 'uppercase',
      }}
    >
      Sneha Enterprises
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services.html" element={<Navigate to="/services" replace />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio.html" element={<Navigate to="/portfolio" replace />} />
          <Route path="/ai" element={<AiPage />} />
          <Route path="/ai.html" element={<Navigate to="/ai" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
