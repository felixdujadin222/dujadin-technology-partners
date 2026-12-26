import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, Lock, Shield, UserCheck } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

const TRUST_PILLARS = [
  {
    title: 'How we protect client data',
    icon: Lock,
    points: [
      'Least-privilege access: engineers only access the specific systems needed for an approved task.',
      'Multi-factor authentication and encrypted connections for all administrative access.',
      'Logical separation between client environments so data never mixes across organizations.',
      'Full activity logging so you can see what was accessed, when, and by whom.',
    ],
  },
  {
    title: 'Our human-in-the-loop approval process',
    icon: UserCheck,
    points: [
      'AI monitors and proposes; a qualified Dujadin engineer verifies every recommendation.',
      'Your designated approver signs off before any configuration or system change is applied.',
      'Emergency or after-hours automated actions only occur if you have agreed to them in writing beforehand.',
    ],
  },
  {
    title: 'Written authorization before any security testing',
    icon: FileCheck2,
    points: [
      'We never run vulnerability scans, penetration tests, or active probes without written authorization.',
      'Every assessment has a documented scope, schedule, and emergency contact before it begins.',
      'Findings are shared confidentially with your authorized stakeholders only.',
    ],
  },
  {
    title: 'No client data in public AI tools',
    icon: Shield,
    points: [
      'Client logs, credentials, documents, and network details are never entered into public AI tools.',
      'Your data is never used to train public or third-party foundation AI models.',
      'Any AI analysis runs inside controlled, private workflows governed by strict confidentiality.',
    ],
  },
];

export function SecurityAndTrustPage() {
  return (
    <>
      <PageMeta
        title="Security & Trust"
        description={`Learn how ${SITE_CONFIG.companyName} protects client data, enforces written authorization before security testing, and keeps client data out of public AI tools.`}
      />

      {/* Header */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Security &amp; Trust
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Trust is earned through clear rules you can inspect.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            We handle sensitive networks, systems, and data for businesses, schools,
            clinics, financial firms, and NGOs. Here is how we protect your
            organization at every step.
          </p>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1628] text-[#2DD4BF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-[#0A1628]">
                    {pillar.title}
                  </h2>
                  <ul className="mt-5 space-y-3 text-base text-slate-700">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Policy Links */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                Privacy &amp; Legal Documentation
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Review how we handle personal information and the terms that govern our
                website and services.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1628] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#112240]"
              >
                Privacy Policy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/terms"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0A1628] hover:bg-slate-50"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
