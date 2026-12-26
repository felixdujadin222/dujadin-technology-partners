import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface CtaBannerProps {
  heading?: string;
  description?: string;
}

export function CtaBanner({
  heading = 'Ready for clearer visibility and calmer IT?',
  description = 'Start with a free IT and systems health check. We review your current setup, highlight practical priorities, and leave you with a plain-spoken plan—with no commitment to sign an ongoing agreement.',
}: CtaBannerProps) {
  return (
    <section className="bg-[#0A1628] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to={SITE_CONFIG.bookingUrl}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2DD4BF] px-6 py-3.5 text-base font-semibold text-[#0A1628] transition-colors hover:bg-[#5EEAD4] sm:w-auto"
          >
            {SITE_CONFIG.primaryCtaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center rounded-lg border border-slate-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800/60 sm:w-auto"
          >
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}
