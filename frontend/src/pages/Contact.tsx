import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRightIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  NavigationIcon,
  SendIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { STORE_INFO } from '../data/catalog';
import { FormField } from '../components/FormField';
import { useSeo } from '../utils/seo';

export function Contact() {
  useSeo('Contact Kavery Stores', `Contact Kavery Stores at ${STORE_INFO.address}, view our map location, or reach us on WhatsApp.`);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name}, I have an enquiry.`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you! Your enquiry has been noted. For quickest response, message us on WhatsApp.');
    setName('');
    setPhone('');
    setMessage('');
  };

  const handleWhatsAppEnquiry = () => {
    const text = `Hello ${STORE_INFO.name},\nName: ${name || '-'}\nPhone: ${phone || '-'}\nMessage: ${message || 'I would like to enquire about an order.'}`;
    window.open(`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-[#E9F7E8]">
        <div className="container-page max-w-6xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Home</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">Contact</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15571E] shadow-sm">
            <MessageCircleIcon className="h-3.5 w-3.5 text-[#2A8A21]" /> Contact &amp; Trust
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            Contact {STORE_INFO.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Reach our store at {STORE_INFO.address} using the WhatsApp shortcut, enquiry form, or map location below.
          </p>
        </div>
      </section>

      <div className="container-page max-w-6xl space-y-8 pt-8">
        {/* 3 Authentic Contact Cards */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9F7E8] text-[#2A8A21]">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">Store Address</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">{STORE_INFO.address}</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-emerald-200 bg-[#E9F7E8] p-5 shadow-soft transition-colors hover:bg-emerald-100/80"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A8A21] text-white">
              <MessageCircleIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">WhatsApp Contact Shortcut</h2>
            <p className="mt-1 text-xs font-semibold text-[#15571E]">{STORE_INFO.whatsappDisplay}</p>
            <p className="mt-0.5 text-[11px] text-[#2A8A21]">Tap to chat on WhatsApp →</p>
          </a>

          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9F7E8] text-[#2A8A21]">
              <MailIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">Store Email</h2>
            <p className="mt-1 text-xs font-medium text-ink">{STORE_INFO.email}</p>
            <p className="mt-0.5 text-[11px] text-muted">Order &amp; catalogue enquiries</p>
          </div>
        </section>

        {/* Contact Form + Interactive Map Location */}
        <section className="grid items-start gap-6 lg:grid-cols-[1fr_1.15fr]">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <div className="border-b border-line pb-3">
              <h2 className="font-display text-lg font-bold text-ink">Send an Enquiry</h2>
              <p className="mt-0.5 text-xs text-muted">
                Send your question here or forward it directly via WhatsApp.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Your name" id="cnt-name" required>
                <input
                  id="cnt-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Enter your name"
                />
              </FormField>
              <FormField label="Phone / WhatsApp number" id="cnt-phone" required>
                <input
                  id="cnt-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder="e.g. 9876543210"
                />
              </FormField>
            </div>

            <FormField label="Message" id="cnt-msg" required>
              <textarea
                id="cnt-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input"
                placeholder="Write your product enquiry, pack size question or Order ID..."
              />
            </FormField>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <button
                type="submit"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#2A8A21] px-5 text-xs font-bold text-white hover:bg-[#15571E]"
              >
                <SendIcon className="h-4 w-4" /> Send Enquiry
              </button>
              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-200 bg-[#E9F7E8] px-4 text-xs font-bold text-[#15571E] hover:bg-emerald-100"
              >
                <MessageCircleIcon className="h-4 w-4" /> Send via WhatsApp
              </button>
            </div>
          </form>

          {/* Store Map Location Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-5">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <NavigationIcon className="h-4 w-4 text-[#2A8A21]" /> Store Map Location
                </h2>
                <p className="mt-0.5 text-xs text-muted">{STORE_INFO.address}</p>
              </div>
              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink hover:border-[#2A8A21] hover:text-[#2A8A21]"
              >
                <ExternalLinkIcon className="h-3.5 w-3.5" /> Get Directions
              </a>
            </div>

            <div className="relative bg-canvas">
              <iframe
                title="Kavery Stores Map — Vangal Checkpost, Karur"
                src={STORE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full border-0 sm:h-[320px] lg:h-[360px]"
              />
            </div>

            <div className="border-t border-line bg-[#E9F7E8]/60 px-5 py-3 text-xs text-muted">
              <span className="font-semibold text-ink">Address:</span> {STORE_INFO.address}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
