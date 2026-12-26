import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { HowWeUseAiPage } from './pages/HowWeUseAiPage';
import { SecurityAndTrustPage } from './pages/SecurityAndTrustPage';
import { AboutPage } from './pages/AboutPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="bg-white py-24 text-center">
      <div className="mx-auto max-w-xl px-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#0F766E]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#0A1628]">Page not found</h1>
        <p className="mt-3 text-base text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-[#0A1628] px-5 py-3 text-sm font-semibold text-white hover:bg-[#112240]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/how-we-use-ai" element={<HowWeUseAiPage />} />
          <Route path="/security-and-trust" element={<SecurityAndTrustPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
