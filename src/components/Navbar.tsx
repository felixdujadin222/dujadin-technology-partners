import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0A1628]/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2DD4BF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A1628]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Simple text wordmark with "Dujadin" emphasized so it can be replaced easily */}
        <Link
          to="/"
          className="flex items-baseline gap-1.5 text-white focus-visible:outline-offset-4"
          aria-label={`${SITE_CONFIG.companyName} home`}
        >
          <span className="text-xl font-bold tracking-tight text-white">
            {SITE_CONFIG.shortName}
          </span>
          <span className="text-sm font-medium tracking-wide text-[#2DD4BF]">
            {SITE_CONFIG.wordmarkSuffix}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {SITE_CONFIG.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#2DD4BF]'
                    : 'text-slate-200 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive ? 'text-[#2DD4BF]' : 'text-slate-200 hover:text-white'
              }`
            }
          >
            Contact
          </NavLink>
          <Link
            to={SITE_CONFIG.bookingUrl}
            className="rounded-lg bg-[#2DD4BF] px-4 py-2.5 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-[#5EEAD4]"
          >
            Book Health Check
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-[#0A1628] px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {SITE_CONFIG.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-base font-medium ${
                    isActive
                      ? 'bg-slate-800 text-[#2DD4BF]'
                      : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-base font-medium ${
                  isActive
                    ? 'bg-slate-800 text-[#2DD4BF]'
                    : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                }`
              }
            >
              Contact
            </NavLink>
            <Link
              to={SITE_CONFIG.bookingUrl}
              className="mt-2 rounded-lg bg-[#2DD4BF] px-4 py-3 text-center text-base font-semibold text-[#0A1628] hover:bg-[#5EEAD4]"
            >
              {SITE_CONFIG.primaryCtaLabel}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
