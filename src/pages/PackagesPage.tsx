import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

const PACKAGES = [
  {
    name: 'Starter',
    subtitle: 'Health Check',
    idealFor: 'Organizations wanting a clear baseline before committing to ongoing services.',
    highlights: [
      'Baseline review of networks, cloud accounts, devices, and backups',
      'Read-only or guided checks with your written permission',
      'Plain-language risk summary and prioritized roadmap',
      'Review session with a Dujadin engineer',
    ],
    featured: false,
  },
  {
    name: 'Protect',
    subtitle: 'Managed Monthly',
    idealFor: 'Organizations needing continuous monitoring, maintenance, and day-to-day support.',
    highlights: [
      '24/7 AI-assisted security and network monitoring',
      'Engineer verification and human-approved remediation',
      'Managed patching, backup checks, and helpdesk support',
      'Regular review meetings and clear audit records',
    ],
    featured: true,
  },
  {
    name: 'Transform',
    subtitle: 'Projects',
    idealFor: 'Targeted upgrades such as network redesign, cloud migration, or AI workflow automation.',
    highlights: [
      'Fixed-scope delivery with clear milestones',
      'Network design options compared on cost, speed, and resilience',
      'Cloud migration, zero-trust remote access, or backup overhaul',
      'AI assistants and workflow automation for finance, HR, customer service, or operations',
    ],
    featured: false,
  },
  {
    name: 'Advisory',
    subtitle: 'Fractional CTO / CISO',
    idealFor: 'Leadership teams needing senior technology and security guidance without a full-time hire.',
    highlights: [
      'Technology and security strategy aligned to budget',
      'Vendor evaluation, board reporting, and policy governance',
      'Compliance readiness planning and tabletop exercises',
      'Collaboration with your internal IT lead or existing providers',
    ],
    featured: false,
  },
];

export function PackagesPage() {
  return (
    <>
      <PageMeta
        title="Packages"
        description="Explore Dujadin Technology Partners packages: Starter (Health Check), Protect (managed monthly), Transform (projects), and Advisory (fractional CTO/CISO)."
      />

      {/* Header */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Packages
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Flexible engagement options for every stage.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Start with a baseline health check, move into managed monthly care,
            deliver a specific upgrade project, or add senior advisory leadership.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 shadow-sm ${
                  pkg.featured
                    ? 'border-[#0F766E] bg-[#0A1628] text-white'
                    : 'border-slate-200 bg-white text-[#0A1628]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        pkg.featured ? 'text-[#2DD4BF]' : 'text-[#115E59]'
                      }`}
                    >
                      {pkg.subtitle}
                    </span>
                    {pkg.featured && (
                      <span className="rounded-full bg-[#2DD4BF]/20 px-2.5 py-0.5 text-xs font-semibold text-[#2DD4BF]">
                        Ongoing Care
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-2xl font-bold">{pkg.name}</h2>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      pkg.featured ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {pkg.idealFor}
                  </p>

                  <div
                    className={`mt-6 border-y py-4 ${
                      pkg.featured ? 'border-slate-700' : 'border-slate-200'
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        pkg.featured ? 'text-[#2DD4BF]' : 'text-[#115E59]'
                      }`}
                    >
                      Contact us for pricing
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={pkg.featured ? 'text-slate-200' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      pkg.featured
                        ? 'bg-[#2DD4BF] text-[#0A1628] hover:bg-[#5EEAD4]'
                        : 'bg-[#0A1628] text-white hover:bg-[#112240]'
                    }`}
                  >
                    Contact us for pricing
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-sm text-slate-600">
              Not sure which package fits? Start with our free IT and systems health
              check—we&apos;ll help you scope only what you actually need.{' '}
              <Link
                to={SITE_CONFIG.bookingUrl}
                className="font-semibold text-[#0F766E] underline"
              >
                Book your health check
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
