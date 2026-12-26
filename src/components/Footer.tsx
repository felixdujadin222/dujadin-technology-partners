import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#0A1628] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Positioning */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-baseline gap-1.5 text-white">
              <span className="text-xl font-bold tracking-tight">
                {SITE_CONFIG.shortName}
              </span>
              <span className="text-sm font-medium text-[#2DD4BF]">
                {SITE_CONFIG.wordmarkSuffix}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              One trusted technology partner. We design, secure, run and improve your
              systems, with human-approved AI built into every service.
            </p>
            <p className="text-xs font-medium text-[#2DD4BF]">
              {SITE_CONFIG.corePromise}
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/services#networking" className="hover:text-[#2DD4BF]">
                  Networking
                </Link>
              </li>
              <li>
                <Link to="/services#computing" className="hover:text-[#2DD4BF]">
                  Computing &amp; Cloud
                </Link>
              </li>
              <li>
                <Link to="/services#ai-automation" className="hover:text-[#2DD4BF]">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/services#cybersecurity" className="hover:text-[#2DD4BF]">
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-[#2DD4BF]">
                  Service Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Trust */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/how-we-use-ai" className="hover:text-[#2DD4BF]">
                  How We Use AI
                </Link>
              </li>
              <li>
                <Link to="/security-and-trust" className="hover:text-[#2DD4BF]">
                  Security &amp; Trust
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2DD4BF]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#2DD4BF]">
                  Resources &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#2DD4BF]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-[#2DD4BF]"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
