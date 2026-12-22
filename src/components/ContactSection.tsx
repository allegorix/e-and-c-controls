import React, { useState } from 'react';
import { Phone, MapPin, ArrowUpRight, ArrowRight, Check, Copy } from 'lucide-react';
import { COMPANY_INFO, EXPERTISE_LIST } from '../data/companyData';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    scope: EXPERTISE_LIST[0].title,
    message: '',
  });

  const buildInquiryMessage = () => {
    const lines = [
      `New Project Inquiry — ${COMPANY_INFO.name}`,
      `Name: ${formData.name}`,
      `Company: ${formData.company}`,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : null,
      `Type of Work: ${formData.scope}`,
      formData.message ? `Details: ${formData.message}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/919447115701?text=${encodeURIComponent(buildInquiryMessage())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildInquiryMessage());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
            Contact <span className="text-[#8fa2b8]">Us</span>
          </h2>
          <div className="w-8 h-px bg-[#ff9b3d]/75" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Glass Details Panel */}
          <div className="lg:col-span-5 glass-panel p-8 sm:p-10 space-y-9 flex flex-col justify-center">
            <div className="space-y-3 pb-8 border-b border-white/[0.12]">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9eb0c4]">
                Address
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#ff9b3d] shrink-0 mt-1 stroke-[1.5]" aria-hidden="true" />
                <div className="space-y-3">
                  <p className="text-base font-light text-[#eef3f8] leading-relaxed">
                    {COMPANY_INFO.name}
                    <br />
                    {COMPANY_INFO.address}
                  </p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9b3d] hover:text-[#ffc282] border-b border-[#ff9b3d]/45 pb-0.5 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9eb0c4]">
                Phone
              </p>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#ff9b3d] shrink-0 mt-1.5 stroke-[1.5]" aria-hidden="true" />
                <div className="flex flex-col gap-1.5">
                  {COMPANY_INFO.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="text-lg font-light text-[#eef3f8] hover:text-[#ff9b3d] tabular-nums transition-colors"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glass Inquiry Form (delivers directly via WhatsApp) */}
          <div className="lg:col-span-7 hud-frame glass-panel p-8 sm:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] placeholder-[#687a90] focus:outline-none focus:border-[#ff9b3d] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company name"
                      className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] placeholder-[#687a90] focus:outline-none focus:border-[#ff9b3d] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone number"
                      className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] placeholder-[#687a90] focus:outline-none focus:border-[#ff9b3d] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email address"
                      className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] placeholder-[#687a90] focus:outline-none focus:border-[#ff9b3d] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                  >
                    Type of Work
                  </label>
                  <select
                    id="contact-scope"
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] focus:outline-none focus:border-[#ff9b3d] transition-colors"
                  >
                    {EXPERTISE_LIST.map((item) => (
                      <option key={item.id} value={item.title} className="bg-[#121b27] text-[#eef3f8]">
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4] mb-2"
                  >
                    Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your electrical work requirements..."
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.2] text-sm font-light text-[#eef3f8] placeholder-[#687a90] focus:outline-none focus:border-[#ff9b3d] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <button
                    type="submit"
                    id="btn-submit-contact"
                    className="hud-frame inline-flex items-center gap-6 px-7 py-3.5 border border-white/30 bg-white/[0.04] hover:border-[#ff9b3d] hover:bg-[#ff9b3d]/12 font-mono text-[11px] uppercase tracking-[0.22em] text-[#eef3f8] transition-colors cursor-pointer"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#ff9b3d]" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7f91a6]">
                    Opens pre-filled message to +91-9447115701
                  </span>
                </div>
              </form>
            ) : (
              <div className="py-10 space-y-6">
                <div className="w-10 h-10 border border-[#ff9b3d]/60 bg-[#ff9b3d]/10 text-[#ff9b3d] flex items-center justify-center">
                  <Check className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-light uppercase tracking-[0.04em] text-[#eef3f8]">
                    Inquiry Ready to Send
                  </h4>
                  <p className="text-sm font-light text-[#b8c6d6] max-w-md leading-relaxed">
                    WhatsApp has been opened with your inquiry for{' '}
                    <span className="text-[#ff9b3d]">{formData.scope}</span>. If it did not open, use the buttons below.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-frame inline-flex items-center gap-2 px-5 py-2.5 border border-[#ff9b3d]/55 bg-[#ff9b3d]/10 hover:bg-[#ff9b3d]/20 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9b3d] transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/[0.18] hover:border-white/40 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c4d0dd] hover:text-[#eef3f8] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#ff9b3d]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9eb0c4] border-b border-white/25 pb-0.5 hover:text-[#eef3f8] transition-colors cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Glass-framed Embedded Google Map */}
        <div className="hud-frame glass-panel overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-white/[0.12]">
            <p className="text-sm font-light text-[#eef3f8]">
              {COMPANY_INFO.addressShort}
            </p>
            <a
              href={COMPANY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-open-google-maps"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9b3d] hover:text-[#ffc282] border border-[#ff9b3d]/45 bg-[#ff9b3d]/5 hover:bg-[#ff9b3d]/15 px-4 py-2 transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="w-full h-80 sm:h-96 bg-[#0e151f]">
            <iframe
              title="E&C Controls Location Map"
              src={COMPANY_INFO.googleMapsEmbedUrl}
              className="w-full h-full border-0 grayscale-[30%] brightness-[0.9] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
