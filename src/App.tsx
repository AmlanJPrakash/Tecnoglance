import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { PageOpeningCurtain, PageTransitionShell } from './components/AbstractPageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <PageOpeningCurtain />
        {/* Subtle tactile paper grain overlay */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] h-full w-full opacity-[0.026] mix-blend-multiply"
        >
          <filter id="tc-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#tc-paper-grain)" />
        </svg>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <PageTransitionShell>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/portfolio" element={<Navigate to="/products" replace />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PageTransitionShell>
          </main>
          <Footer />
          <AccessibilityWidget />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
