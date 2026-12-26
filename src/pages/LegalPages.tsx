import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../config/site';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description={`Privacy policy for ${SITE_CONFIG.companyName}.`}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Legal
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#0A1628]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Last updated: December 2026
          </p>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                1. Information we collect
              </h2>
              <p className="mt-2">
                When you contact {SITE_CONFIG.companyName} or request an IT and
                systems health check, we collect the contact details you provide (such
                as your name, organization, email address, phone number, and message).
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                2. How we use your information
              </h2>
              <p className="mt-2">
                We use your contact details solely to respond to your inquiry, schedule
                requested consultations, and deliver agreed services. We do not sell
                your personal information.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                3. Client data and AI tools
              </h2>
              <p className="mt-2">
                Client data, system logs, and configuration files are never entered into
                public AI tools and are never used to train public AI models.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">4. Cookies</h2>
              <p className="mt-2">
                This site uses essential browser storage to remember your cookie
                preferences. Any optional analytics are only enabled if you accept them.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">5. Contact</h2>
              <p className="mt-2">
                For privacy questions or data requests, email{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#0F766E] underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms of Service"
        description={`Terms of service for ${SITE_CONFIG.companyName}.`}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Legal
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#0A1628]">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Last updated: December 2026
          </p>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                1. Website information
              </h2>
              <p className="mt-2">
                The content on this website is provided for general information about{' '}
                {SITE_CONFIG.companyName} services. Specific deliverables, service
                levels, and pricing are governed by a separate written agreement.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                2. Written authorization
              </h2>
              <p className="mt-2">
                No security testing, scanning, or system modification is performed
                without explicit written authorization from an authorized
                representative of your organization.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A1628]">
                3. No guarantee of zero risk
              </h2>
              <p className="mt-2">
                While our services are designed to improve detection, response, and
                resilience, no security program can prevent every possible attack or
                eliminate all operational risk.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
