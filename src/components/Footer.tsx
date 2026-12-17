import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onOpenPolicy: (policyKey: string) => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, onOpenContact }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#292824] text-[#F7F5F0] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Newsletter Band */}
        <div className="pb-14 mb-14 border-b border-[#F7F5F0]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-[#B5A797] mb-3">STUDIO DISPATCH</p>
            <h2 className="font-serif text-[1.85rem] sm:text-[2.25rem] font-normal text-[#FFFFFF] leading-tight">
              Receive inspiration for beautiful living.
            </h2>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div
                role="status"
                className="flex items-start gap-3 p-4 bg-[#1D1D1B] border border-[#B5A797]/40 rounded-[3px] text-[13.5px] text-[#F7F5F0]"
              >
                <Check className="w-4 h-4 text-[#D9CBB9] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FFFFFF]">
                    Address validated for newsletter preview.
                  </p>
                  <p className="text-[#B5A797] text-[12.5px] mt-0.5">
                    Ready to connect to your mailing list provider (no live email service is
                    connected in this static build).
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className="flex-1 px-4 py-3 bg-[#1D1D1B] border border-[#F7F5F0]/20 text-[#FFFFFF] placeholder:text-[#B5A797]/75 text-[14px] rounded-[3px] focus:outline-none focus:border-[#D9CBB9]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F7F5F0] text-[#1D1D1B] text-[13px] font-medium tracking-[0.04em] rounded-[3px] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F5F0]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
                {error && (
                  <p id="newsletter-error" role="alert" className="text-[12.5px] text-[#D9CBB9]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Footer Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F7F5F0]/15">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="font-serif text-[1.5rem] tracking-[0.14em] uppercase text-[#FFFFFF] inline-block mb-4"
            >
              Atelier Living
            </a>
            <p className="text-[14px] leading-[1.65] text-[#D5D0C8]/85 max-w-[34ch] mb-6">
              Contemporary luxury interiors, curated solid-timber and stone furniture, and bespoke
              design services crafted for serene everyday living.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#journal"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#journal');
                }}
                aria-label="Atelier Living Editorial Journal"
                className="w-9 h-9 rounded-[3px] border border-[#F7F5F0]/20 flex items-center justify-center text-[#D9CBB9] hover:text-[#FFFFFF] hover:border-[#F7F5F0]/50 transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#services');
                }}
                aria-label="Atelier Living Studio Profile"
                className="w-9 h-9 rounded-[3px] border border-[#F7F5F0]/20 flex items-center justify-center text-[#D9CBB9] hover:text-[#FFFFFF] hover:border-[#F7F5F0]/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                aria-label="Contact Atelier Living"
                className="w-9 h-9 rounded-[3px] border border-[#F7F5F0]/20 flex items-center justify-center text-[#D9CBB9] hover:text-[#FFFFFF] hover:border-[#F7F5F0]/50 transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#B5A797] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#F7F5F0]/85">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#home');
                  }}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#collections');
                  }}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#philosophy');
                  }}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#services');
                  }}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#journal');
                  }}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Journal
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#B5A797] mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#F7F5F0]/85">
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('faqs')}
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('returns')}
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Get in Touch (clearly illustrative fictional studio info) */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#B5A797] mb-4">
              Get in Touch
            </h3>
            <dl className="space-y-2.5 text-[14px] text-[#F7F5F0]/85">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>studio@atelierliving.example</dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="tabular-nums">+1 (212) 555-0148</dd>
              </div>
              <div>
                <dt className="sr-only">Address</dt>
                <dd>48 Mercer Street, Studio 3B · New York (Illustrative)</dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd className="text-[#B5A797] text-[13px]">Tue – Sat · 10:00 AM – 6:00 PM</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-[#B5A797]">
          <p>&copy; {new Date().getFullYear()} Atelier Living. Fictional brand template for interior design showcase.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
