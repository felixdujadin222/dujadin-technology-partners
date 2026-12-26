import { Link } from 'react-router-dom';
import { ArrowRight, Bot, CheckCircle2, Cloud, Network, Shield } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

const SERVICE_SECTIONS = [
  {
    id: 'networking',
    badge: 'Connect',
    title: 'Networking',
    icon: Network,
    summary:
      'Dependable, secure connectivity between offices, clinics, campuses, and remote staff—designed with clear cost, speed, and resilience trade-offs.',
    capabilities: [
      'AI-assisted network design with two or three options compared side by side on cost, speed, and resilience.',
      'Improvement suggestions drawn from your real traffic data rather than guesswork.',
      'Secure connections between sites and remote staff using SD-WAN, encrypted tunnels, zero-trust access, and backup connectivity.',
      'Predictive monitoring that warns your team before switches, firewalls, or links fail.',
    ],
    benefits: [
      'Make informed upgrade decisions with clear cost-vs-resilience options',
      'Keep remote and multi-site staff connected securely without complex VPN friction',
      'Spot failing hardware or bandwidth bottlenecks before outages disrupt work',
    ],
  },
  {
    id: 'computing',
    badge: 'Compute',
    title: 'Computing and Cloud',
    icon: Cloud,
    summary:
      'Reliable day-to-day cloud infrastructure, servers, devices, and user support—kept healthy, backed up, and easy for your staff to use.',
    capabilities: [
      'Cloud migration and ongoing management across Microsoft 365, Google Workspace, and cloud servers.',
      'Server administration, capacity planning, and routine maintenance.',
      'Automated backup and tested recovery so critical files and systems can be restored cleanly.',
      'Device management and patching for laptops, desktops, and shared workstations.',
      'Responsive helpdesk support for everyday staff questions and technical issues.',
    ],
    benefits: [
      'One accountable team for cloud, servers, devices, backups, and user support',
      'Confidence that backups actually work when needed',
      'Predictable day-to-day operations without needing a full in-house IT department',
    ],
  },
  {
    id: 'ai-automation',
    badge: 'Automate',
    title: 'AI Automation',
    icon: Bot,
    summary:
      'Practical AI assistants and workflow automation that reduce repetitive manual work across your organization—with human review built in.',
    capabilities: [
      'AI assistants and workflow automation tailored for finance, HR, customer service, and operations.',
      'Document sorting, ticket routing, and structured drafting connected to your existing tools.',
      'Private, controlled workflows where client and staff data is never sent to public AI tools.',
      'Human-in-the-loop approval checkpoints before sensitive actions or external communications.',
    ],
    benefits: [
      'Save staff hours on repetitive intake, reporting, and coordination tasks',
      'Keep sensitive organizational data out of public AI tools',
      'Start with high-value, low-risk workflows that your team can trust',
    ],
  },
  {
    id: 'cybersecurity',
    badge: 'Protect',
    title: 'Cybersecurity',
    icon: Shield,
    summary:
      'Practical security controls that reduce real-world risk, speed up detection, and help your staff work safely without slowing down daily operations.',
    capabilities: [
      'AI-assisted discovery of weaknesses in systems, applications, and networks (always with your written permission), ranked by real risk.',
      'Access-control design using least privilege and multi-factor authentication (MFA).',
      '24/7 monitoring to surface suspicious logins, malware signals, and policy drift early.',
      'Staff phishing training and practical security awareness tailored to your team.',
      'Calm incident response to contain issues, investigate root causes, and guide recovery.',
      'Compliance support to help organize evidence and controls for sector requirements.',
    ],
    benefits: [
      'Focus budget on the highest-risk gaps first',
      'Reduce account takeover risk with strong MFA and least privilege',
      'Clearer visibility into what is happening across devices and cloud accounts',
    ],
  },
];

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Explore Dujadin Technology Partners services across Networking, Computing and Cloud, AI Automation, and Cybersecurity."
      />

      {/* Page Header */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Networking, computing, AI automation, and cybersecurity—integrated.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Every service combines AI-assisted analysis with experienced engineering
            oversight and your explicit approval before changes are made.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {SERVICE_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-lg border border-slate-700 bg-[#112240] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-[#2DD4BF] hover:text-white"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service Sections */}
      <div className="divide-y divide-slate-200 bg-white">
        {SERVICE_SECTIONS.map((service, index) => {
          const Icon = service.icon;
          const isAlt = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-16 sm:py-20 ${isAlt ? 'bg-[#F8FAFC]' : 'bg-white'}`}
              aria-labelledby={`${service.id}-heading`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A1628] text-[#2DD4BF]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#115E59]">
                      {service.badge}
                    </p>
                    <h2
                      id={`${service.id}-heading`}
                      className="mt-1 text-3xl font-bold tracking-tight text-[#0A1628]"
                    >
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-700">
                      {service.summary}
                    </p>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0A1628]">
                        Key benefits
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={SITE_CONFIG.bookingUrl}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A1628]"
                      >
                        {SITE_CONFIG.primaryCtaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                      <h3 className="text-lg font-bold text-[#0A1628]">
                        What&apos;s included
                      </h3>
                      <ul className="mt-5 space-y-4">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-3 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
                          >
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0F766E]"
                              aria-hidden="true"
                            />
                            <span className="text-base leading-relaxed text-slate-700">
                              {cap}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner />
    </>
  );
}
