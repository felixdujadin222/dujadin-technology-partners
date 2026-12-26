import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

const CATEGORIES = ['All', 'Networking', 'Computing & Cloud', 'AI Automation', 'Cybersecurity'] as const;

const UPCOMING_GUIDES = [
  {
    category: 'Cybersecurity',
    title: 'Multi-Factor Authentication Checklist for Lean Teams',
    summary:
      'A plain-language guide on rolling out MFA across email, banking, and shared cloud tools without locking staff out.',
    status: 'Publishing soon',
  },
  {
    category: 'Networking',
    title: 'Choosing Backup Internet for Clinics, Schools, and Offices',
    summary:
      'A practical comparison of dual-ISP, LTE/5G failover, and SD-WAN options based on cost and resilience.',
    status: 'Publishing soon',
  },
  {
    category: 'Computing & Cloud',
    title: 'How to Test Your Backups Before You Actually Need Them',
    summary:
      'A simple quarterly backup-verification checklist for small and mid-sized organizations.',
    status: 'Publishing soon',
  },
  {
    category: 'AI Automation',
    title: 'Safe Rules for Using AI Tools at Work',
    summary:
      'A staff policy template explaining what never belongs in public AI tools and how to verify AI-assisted outputs.',
    status: 'Publishing soon',
  },
];

export function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? UPCOMING_GUIDES
      : UPCOMING_GUIDES.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageMeta
        title="Resources & Guides"
        description={`Plain-spoken technology, networking, computing, and security tips and guides from ${SITE_CONFIG.companyName}.`}
      />

      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Resources &amp; Guides
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Plain-spoken technology and security tips and guides.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
            Practical checklists and guides for small and mid-sized organizations. New
            articles are being prepared and will be published here shortly.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources by topic">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#0A1628] text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Guide Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0A1628]/5 px-3 py-1 text-xs font-semibold text-[#115E59]">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <BookOpen
                      className="mt-1 h-5 w-5 shrink-0 text-[#115E59]"
                      aria-hidden="true"
                    />
                    <h2 className="text-xl font-bold text-[#0A1628]">{item.title}</h2>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
