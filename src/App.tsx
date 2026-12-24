import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { PageTransitionShell } from './components/AbstractPageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AccessibilityWidget } from './components/AccessibilityWidget';
// import { GlobalRulerScrollbar } from './components/PrecisionRulerScrollbar';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { MediaPage } from './pages/MediaPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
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

        {/* Outer architectural vertical rails (edges only, clear center) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[15]"
        >
          <div className="tc-global-rail mx-auto h-full max-w-[1440px] border-x" />
        </div>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <PageTransitionShell>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<Navigate to="/#products" replace />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/portfolio" element={<Navigate to="/#products" replace />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PageTransitionShell>
          </main>
          <Footer />
          <AccessibilityWidget />
          {/* <GlobalRulerScrollbar /> */}
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
