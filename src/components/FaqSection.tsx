import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is a health check and what does it cost?',
    answer:
      'Our IT and systems health check is a structured baseline review of your accounts, devices, network setup, and backups. It is free for qualified organizations and ends with a clear, plain-language summary of what is working well and where the biggest risks or bottlenecks are. No system changes are made during the check.',
  },
  {
    question: 'Do you need access to our systems?',
    answer:
      'Only with your written permission, and only to the extent needed for the agreed scope. For an initial health check, we often start with a guided review alongside your team or read-only diagnostic checks. Any deeper testing or ongoing monitoring is explicitly authorized in writing beforehand.',
  },
  {
    question: 'Will AI make changes without asking us?',
    answer:
      'No. Nothing changes in your systems without human approval, except automations you have approved in writing in advance. Our AI tools monitor, correlate signals, and draft recommendations, and an engineer verifies every proposal before you approve it.',
  },
  {
    question: 'How do you protect our data?',
    answer:
      'We follow strict least-privilege access, encrypt data in transit and at rest, and log every engineering action for your audit trail. Your organization’s data is never entered into public AI tools and is never used to train public AI models.',
  },
  {
    question: 'Do you work with small organizations?',
    answer:
      'Yes. We specifically serve small and mid-sized businesses, schools, clinics, financial firms, and NGOs that rely on modern technology every day without a full in-house IT team.',
  },
  {
    question: 'How quickly do you respond to an issue or incident?',
    answer:
      'Our AI-assisted monitoring helps surface urgent issues faster so engineers can triage without delay. Exact guaranteed response times depend on the service package you choose and are set out in your written service agreement.',
  },
  {
    question: 'Can you work with our existing IT person or provider?',
    answer:
      'Yes. Many clients have an internal IT coordinator or a local support vendor. We can work alongside them—handling specialized network design, cloud operations, security monitoring, or fractional advisory—while keeping roles and approval boundaries clear.',
  },
  {
    question: 'What happens if we have an attack?',
    answer:
      'No provider can prevent every attack, so we focus on faster detection, faster containment, and reliable recovery. If an incident occurs, our engineers help contain affected accounts or devices (with your approval or pre-agreed containment rules), investigate how it happened, restore clean backups, and guide your team through next steps.',
  },
];

interface FaqSectionProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
}

export function FaqSection({
  items = HOME_FAQS,
  title = 'Frequently asked questions',
  subtitle = 'Plain, honest answers about how we work, how we use AI, and what to expect.',
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-lg text-slate-700">{subtitle}</p>
        </div>

        <dl className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="py-5">
                <dt>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-[#0A1628] sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#115E59] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </dt>
                {isOpen && (
                  <dd
                    id={panelId}
                    className="mt-3 pr-8 text-base leading-relaxed text-slate-700"
                  >
                    {item.answer}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
