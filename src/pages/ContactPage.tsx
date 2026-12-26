import { type FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../config/site';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialPackage = searchParams.get('package');
  const intent = searchParams.get('intent');

  const defaultMessage =
    intent === 'health-check'
      ? 'I would like to book a free IT and systems health check for our organization.'
      : initialPackage
        ? `I would like pricing and scope details for the ${initialPackage} package.`
        : '';

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    needs: defaultMessage,
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState('');

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.needs.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email address, and what you need.');
      return;
    }

    setStatus('submitting');

    // If a form endpoint (e.g. Formspree or backend API) is configured in site.ts, send via fetch
    if (SITE_CONFIG.contact.formEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...formData,
            _subject: `New inquiry from ${formData.name} (${formData.organization || 'No org'})`,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('submitted');
        return;
      } catch {
        setStatus('error');
        setErrorMessage(
          `We could not send your message automatically. Please email us directly at ${SITE_CONFIG.contact.email}.`
        );
        return;
      }
    }

    // Fallback when no backend endpoint is configured yet: show confirmation + offer mailto
    setStatus('submitted');
  };

  const mailtoFallbackHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Inquiry from ${formData.name || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nWhat we need:\n${formData.needs}`
  )}`;

  return (
    <>
      <PageMeta
        title="Contact"
        description={`Book a free IT and systems health check or contact ${SITE_CONFIG.companyName} by form, email, phone, or WhatsApp.`}
      />

      <section className="bg-[#0A1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s talk about your technology and security goals.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Book a free IT and systems health check or send us a note. You&apos;ll
            hear back from an engineer—no high-pressure sales scripts.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-[#0A1628]">Send us a message</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Fields marked with * are required.
                </p>

                {status === 'submitted' ? (
                  <div
                    role="status"
                    className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-lg font-bold">
                          Thank you, {formData.name}. Your request is ready.
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed">
                          {SITE_CONFIG.contact.formEndpoint
                            ? 'Your message has been sent and our team has been notified by email.'
                            : 'This static site does not have an email endpoint connected yet. Click below to open your email app with your message pre-filled, or connect a form endpoint in src/config/site.ts.'}
                        </p>
                        {!SITE_CONFIG.contact.formEndpoint && (
                          <a
                            href={mailtoFallbackHref}
                            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#112240]"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            Send via email app
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                    {status === 'error' && errorMessage && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0A1628]"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-[#0A1628] focus:border-[#0F766E]"
                          placeholder="Your full name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-sm font-semibold text-[#0A1628]"
                        >
                          Organization
                        </label>
                        <input
                          id="contact-org"
                          name="organization"
                          type="text"
                          autoComplete="organization"
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({ ...formData, organization: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-[#0A1628] focus:border-[#0F766E]"
                          placeholder="Company, school, clinic, or NGO"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#0A1628]"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-[#0A1628] focus:border-[#0F766E]"
                          placeholder="you@organization.org"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-[#0A1628]"
                        >
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-[#0A1628] focus:border-[#0F766E]"
                          placeholder="+234 9033800523"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-needs"
                        className="block text-sm font-semibold text-[#0A1628]"
                      >
                        What you need *
                      </label>
                      <textarea
                        id="contact-needs"
                        name="needs"
                        rows={5}
                        required
                        value={formData.needs}
                        onChange={(e) =>
                          setFormData({ ...formData, needs: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-[#0A1628] focus:border-[#0F766E]"
                        placeholder="Tell us about your team size, current setup, or what you'd like help with."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full rounded-lg bg-[#0F766E] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#0A1628] disabled:opacity-60 sm:w-auto"
                    >
                      {status === 'submitting' ? 'Sending...' : 'Send inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Direct Contact, Health Check Booking & WhatsApp */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl bg-[#0A1628] p-7 text-white">
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-5 w-5 text-[#2DD4BF]" aria-hidden="true" />
                  <h2 className="text-xl font-bold">
                    {SITE_CONFIG.primaryCtaLabel}
                  </h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Prefer to pick a time directly? Use our booking link to schedule an
                  introductory health check call.
                </p>
                <a
                  href="#contact-name"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      needs:
                        prev.needs ||
                        'I would like to schedule a free IT and systems health check.',
                    }))
                  }
                  className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#2DD4BF] px-4 py-3 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-[#5EEAD4]"
                >
                  Request Health Check Slot
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-[#0A1628]">Direct contact</h2>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0A1628]">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-[#0F766E] hover:underline"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0A1628]">Phone</p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/[^\d+]/g, '')}`}
                        className="text-[#0F766E] hover:underline"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0A1628]">Location</p>
                      <p>{SITE_CONFIG.contact.address}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A1628] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112240]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                    Message us on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
