import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  FileSearch,
  Lock,
  Network,
  Shield,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { FaqSection } from '../components/FaqSection';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

const HERO_LOOP_PREVIEW = [
  {
    step: '01',
    title: 'Detect',
    detail: 'AI watches logs, traffic, and system health.',
    icon: Activity,
  },
  {
    step: '02',
    title: 'Propose',
    detail: 'Drafts a plain-language fix with clear impact.',
    icon: FileSearch,
  },
  {
    step: '03',
    title: 'Verify',
    detail: 'An engineer checks context and safety.',
    icon: UserCheck,
  },
  {
    step: '04',
    title: 'Approve',
    detail: 'You sign off before anything changes.',
    icon: CheckCircle2,
  },
];

const PILLARS = [
  {
    name: 'Connect',
    subtitle: 'Networking',
    description:
      'AI-assisted network design compared on cost, speed, and resilience, secure multi-site and remote connections, and predictive monitoring before equipment fails.',
    icon: Network,
    to: '/services#networking',
  },
  {
    name: 'Compute',
    subtitle: 'Cloud, Systems & AI Automation',
    description:
      'Reliable cloud migration and management, servers, tested backups, device and helpdesk support, plus practical AI automation for finance, HR, and operations.',
    icon: Cpu,
    to: '/services#computing',
  },
  {
    name: 'Protect',
    subtitle: 'Cybersecurity',
    description:
      'AI-assisted weakness discovery (with written permission), least-privilege access, 24/7 monitoring, phishing training, incident response, and compliance support.',
    icon: Shield,
    to: '/services#cybersecurity',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Health check',
    description:
      'We review your networks, cloud accounts, devices, and backups to establish a clear, honest baseline.',
  },
  {
    number: '02',
    title: 'Roadmap',
    description:
      'You receive a plain-spoken plan ranked by real risk and budget—no jargon, no unnecessary extras.',
  },
  {
    number: '03',
    title: 'Managed service',
    description:
      'We run and monitor your systems, surface issues early with AI, verify every proposal, and ask for your sign-off.',
  },
  {
    number: '04',
    title: 'Regular reviews',
    description:
      'We meet on a steady schedule to review performance, security, costs, and upcoming needs as you grow.',
  },
];

const TRUST_SIGNALS = [
  {
    title: 'Written authorization first',
    description:
      'We never scan, test, or access your systems without explicit written permission and an agreed scope.',
    icon: FileCheck2,
  },
  {
    title: 'Human approval on changes',
    description:
      'Nothing changes in your systems without human approval, except automations you have approved in writing in advance.',
    icon: UserCheck,
  },
  {
    title: 'No client data in public AI',
    description:
      'Your logs, documents, and configurations are never entered into public AI tools or used to train public models.',
    icon: Lock,
  },
  {
    title: 'Built for lean teams',
    description:
      'Designed for small and mid-sized businesses, schools, clinics, financial firms, and NGOs.',
    icon: ShieldCheck,
  },
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="Dujadin Technology Partners brings your networks, computing, cybersecurity and AI together under one trusted partner. Our AI finds and proposes. Our engineers verify. You approve."
      />

      {/* Hero Section: balanced 2-column layout with Approval Loop graphic */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#112240] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                Networking · Computing · Cybersecurity · AI
              </p>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Secure, connected, intelligent technology for growing organizations.
              </h1>
              <p className="mt-6 text-xl leading-relaxed text-slate-200">
                {SITE_CONFIG.companyName} brings your networks, computing, cybersecurity
                and AI together under one trusted partner.
              </p>
              <p className="mt-4 border-l-2 border-[#2DD4BF] pl-4 text-base font-medium text-slate-200">
                {SITE_CONFIG.corePromise} Nothing changes in your systems without human
                approval, except automations you have approved in writing in advance.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to={SITE_CONFIG.bookingUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2DD4BF] px-6 py-4 text-base font-semibold text-[#0A1628] transition-colors hover:bg-[#5EEAD4]"
                >
                  {SITE_CONFIG.primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-6 py-4 text-base font-semibold text-white transition-colors hover:border-slate-400 hover:bg-[#112240]"
                >
                  Explore services
                </Link>
              </div>
            </div>

            {/* Right-side Approval Loop visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-[#112240] p-6 shadow-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    Human-Approved AI Loop
                  </span>
                  <span className="rounded-full bg-[#0A1628] px-2.5 py-1 text-xs font-medium text-slate-200">
                    No unapproved changes
                  </span>
                </div>

                <ol className="mt-5 space-y-4">
                  {HERO_LOOP_PREVIEW.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.step}
                        className="flex items-start gap-3.5 rounded-xl border border-slate-700/60 bg-[#0A1628]/70 p-3.5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#112240] text-[#2DD4BF]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            <span className="mr-1.5 text-[#2DD4BF]">{item.step}.</span>
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-5 pt-1 text-right">
                  <Link
                    to="/how-we-use-ai"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] hover:underline"
                  >
                    See the full 6-step process
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl">
            Most organizations depend on technology they cannot afford to design,
            secure and manage properly. We close that gap.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
            Small and mid-sized businesses, schools, clinics, financial firms, and NGOs
            deserve better design, faster detection, faster response, and clearer
            visibility—without needing a full in-house IT team.
          </p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="pillars-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="pillars-heading"
              className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl"
            >
              Three pillars under one partner. AI runs through all three.
            </h2>
            <p className="mt-3 text-lg text-slate-700">
              We design, secure, run, and improve your systems as one integrated
              service so nothing falls between separate vendors.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A1628] text-[#2DD4BF]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#115E59]">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0A1628]">
                      {pillar.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-700">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <Link
                      to={pillar.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#115E59] hover:text-[#0A1628]"
                    >
                      Learn more about {pillar.name.toLowerCase()}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Human-Approved AI Section */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20" aria-labelledby="ai-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                Human-Approved AI
              </p>
              <h2
                id="ai-heading"
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                &ldquo;Our AI finds and proposes. Our engineers verify. You
                approve.&rdquo;
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-200">
                AI helps us compare designs, spot patterns across thousands of events,
                and warn your team early. Nothing changes in your systems without human
                approval, except automations you have approved in writing in advance.
              </p>
              <div className="mt-7">
                <Link
                  to="/how-we-use-ai"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2DD4BF] px-5 py-3 text-sm font-semibold text-[#2DD4BF] transition-colors hover:bg-[#2DD4BF] hover:text-[#0A1628]"
                >
                  See our 6-step approval loop
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#112240] p-8">
              <h3 className="text-lg font-semibold text-white">
                What this means in practice
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-slate-200 sm:text-base">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2DD4BF]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Better design:</strong> compare network and cloud options on
                    cost, speed, and resilience before you spend.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2DD4BF]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Faster detection &amp; response:</strong> unusual logins,
                    traffic spikes, and hardware warnings are surfaced early with clear
                    context.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2DD4BF]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Clearer visibility:</strong> you see what was found, why it
                    matters, and what you approved.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl"
            >
              How it works
            </h2>
            <p className="mt-3 text-lg text-slate-700">
              A calm, structured process from day one—built around your pace and
              budget.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <span className="text-sm font-bold text-[#115E59]">{step.number}</span>
                <h3 className="mt-2 text-xl font-bold text-[#0A1628]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section
        className="border-t border-slate-200 bg-white py-16 sm:py-20"
        aria-labelledby="trust-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="trust-heading"
              className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl"
            >
              Built on clear boundaries, not hype
            </h2>
            <p className="mt-3 text-lg text-slate-700">
              No technology partner can promise zero risk. Instead, we commit to
              transparent controls you can verify.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_SIGNALS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-6"
                >
                  <Icon className="h-6 w-6 text-[#115E59]" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-[#0A1628]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* Final CTA */}
      <CtaBanner />
    </>
  );
}
