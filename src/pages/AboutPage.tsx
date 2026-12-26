import { MapPin, Target, User } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBanner } from '../components/CtaBanner';
import { SITE_CONFIG } from '../config/site';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About"
        description={`Learn about ${SITE_CONFIG.companyName}'s story, mission, and commitment to helping organizations stay connected, protected, and productive.`}
      />

      {/* Header */}
      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            About {SITE_CONFIG.companyName}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Closing the technology gap for organizations that keep communities running.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
            Small and mid-sized businesses, schools, clinics, financial firms, and NGOs
            rely on the same digital tools as large enterprises—without a full in-house
            IT team. We exist to give them one calm, accountable partner.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#2DD4BF]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>
              Based in {SITE_CONFIG.location}. Serving clients in {SITE_CONFIG.region}.
            </span>
          </p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <h2 className="text-2xl font-bold text-[#0A1628]">Why We Started</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                Too many organizations are forced to stitch together separate vendors
                for networking, cloud computing, and cybersecurity. When something
                slows down—or an account is compromised—each vendor points to the other,
                and the organization is left paying the cost.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {SITE_CONFIG.companyName} was founded to bring all three pillars
                together—Connect, Compute, and Protect—with AI running through every
                layer. By pairing AI-assisted analysis with experienced human judgment,
                we help lean teams design better systems, catch issues sooner, and
                stay productive.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <div className="flex items-center gap-2.5">
                <Target className="h-6 w-6 text-[#115E59]" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#0A1628]">Our Mission</h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                To design, secure, run, and improve technology for organizations
                without a full in-house IT team—through plain-spoken advice, clear
                visibility, and human-approved AI.
              </p>
              <p className="mt-4 border-l-2 border-[#115E59] pl-4 text-sm font-semibold text-[#0A1628]">
                {SITE_CONFIG.corePromise} Nothing changes in your systems without human
                approval, except automations you have approved in writing in advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section (single-founder honest layout, no padded roles or unverified certs) */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20" aria-labelledby="leadership-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <User className="h-6 w-6 text-[#115E59]" aria-hidden="true" />
            <h2
              id="leadership-heading"
              className="text-3xl font-bold tracking-tight text-[#0A1628]"
            >
              Leadership
            </h2>
          </div>

          <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#115E59]">
              Founder &amp; Managing Partner
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-[#0A1628]">
              {SITE_CONFIG.companyName}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Every engagement is led directly by our Founder and Managing Partner,
              ensuring clear accountability, plain-spoken communication, and strict
              adherence to our human-approved AI governance standards.
            </p>
          </article>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
