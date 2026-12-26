import { Link } from 'react-router-dom';
import { Lock, ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ApprovalLoop } from '../components/ApprovalLoop';
import { CtaBanner } from '../components/CtaBanner';

export function HowWeUseAiPage() {
  return (
    <>
      <PageMeta
        title="How We Use AI"
        description="See Dujadin Technology Partners' 6-step human-approved AI loop, what AI does across networking, computing, and security, and our responsible AI commitment."
      />

      {/* Header */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            How We Use AI
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Our AI finds and proposes. Our engineers verify. You approve.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
            Nothing changes in your systems without human approval, except automations
            you have approved in writing in advance.
          </p>
        </div>
      </section>

      {/* 6-step Approval Loop */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20" aria-labelledby="loop-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="loop-heading"
              className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl"
            >
              The 6-step approval loop
            </h2>
            <p className="mt-3 text-lg text-slate-700">
              Every alert, optimization, and configuration change follows this exact
              sequence.
            </p>
          </div>

          <div className="mt-10">
            <ApprovalLoop />
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm leading-relaxed text-slate-700">
              <strong>Pre-approved automation rule:</strong> Nothing changes in your
              systems without human approval, except automations you have approved in
              writing in advance. If your organization wants a specific automated
              containment action (such as temporarily locking a clearly compromised
              account after hours), that rule is scoped and signed off in writing
              beforehand.
            </p>
          </div>
        </div>
      </section>

      {/* What AI Does vs What Humans Always Decide */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1628] text-[#2DD4BF]">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0A1628]">
                What AI does in networking, computing &amp; security
              </h2>
              <ul className="mt-5 space-y-3.5 text-base text-slate-700">
                <li>
                  • <strong>Networking:</strong> compares network designs on cost, speed,
                  and resilience, analyses real traffic, and warns before equipment
                  fails.
                </li>
                <li>
                  • <strong>Computing &amp; automation:</strong> spots server capacity
                  trends, surfaces backup anomalies, and powers supervised finance, HR,
                  customer service, and operations workflows.
                </li>
                <li>
                  • <strong>Cybersecurity:</strong> scans continuously to surface
                  unusual behavior faster, groups related alerts, and ranks weaknesses
                  by real risk.
                </li>
                <li>
                  • <strong>Clear reporting:</strong> drafts plain-language explanations
                  of what was found and what options exist.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#115E59]/30 bg-[#F8FAFC] p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#115E59] text-white">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0A1628]">
                What humans always decide
              </h2>
              <ul className="mt-5 space-y-3.5 text-base text-slate-700">
                <li>
                  • Whether a finding is a genuine risk in your organization&apos;s
                  context.
                </li>
                <li>
                  • Whether and when to apply a software patch, firewall rule, or
                  configuration change.
                </li>
                <li>
                  • Which users receive elevated access or exceptions to security
                  policies.
                </li>
                <li>
                  • How to balance cost, speed, and resilience in network or cloud
                  upgrades.
                </li>
                <li>
                  • All incident containment, communication, and recovery decisions.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible AI Commitment */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20" aria-labelledby="responsible-ai">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-700 bg-[#112240] p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <Lock className="h-6 w-6 text-[#2DD4BF]" aria-hidden="true" />
              <h2 id="responsible-ai" className="text-2xl font-bold sm:text-3xl">
                Our Responsible AI Commitment
              </h2>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-slate-200">
              Your organization&apos;s data belongs to you. Client data, logs, network
              diagrams, and internal documents are{' '}
              <strong className="text-white">
                never used to train public AI models
              </strong>{' '}
              and are{' '}
              <strong className="text-white">
                never entered into public AI tools
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/security-and-trust"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2DD4BF] hover:underline"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Read our Security &amp; Trust practices
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
