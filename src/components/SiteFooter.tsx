import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer
      id="site-footer-root"
      className="bg-[#16337A] !text-white"
      style={{ backgroundColor: '#16337A', color: '#FFFFFF' }}
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/img/tulasi-logo.webp"
                alt="Tulasi Healthcare"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg bg-white p-1 object-contain"
              />
              <span
                className="text-lg font-bold !text-white"
                style={{ color: '#FFFFFF' }}
              >
                Tulasi Healthcare
              </span>
            </div>
            <p
              className="text-sm leading-relaxed !text-[#CBD5E1]"
              style={{ color: '#CBD5E1', fontSize: '0.875rem' }}
            >
              NABH-accredited psychiatric care since 2002.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <h3
              className="text-xs font-bold uppercase tracking-wider !text-white"
              style={{ color: '#FFFFFF', fontSize: '0.75rem' }}
            >
              JP Nagar Clinic
            </h3>
            <p
              className="flex items-start gap-2 !text-[#CBD5E1]"
              style={{ color: '#CBD5E1', fontSize: '0.875rem' }}
            >
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 !text-white"
                style={{ color: '#FFFFFF' }}
                aria-hidden="true"
              />
              <span style={{ color: '#CBD5E1' }}>
                166, 4th Cross Road, JP Nagar 4th Phase, Bengaluru 560078
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="tel:+917707070001"
                data-config="phone-link"
                data-conversion="call"
                className="inline-flex items-center gap-2 font-semibold !text-white hover:underline"
                style={{ color: '#FFFFFF' }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span data-config="phone-display">+91 77070 70001</span>
              </a>
              <a
                href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
                data-config="whatsapp-link"
                data-conversion="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold !text-white hover:underline"
                style={{ color: '#FFFFFF' }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-2 pt-6 text-xs !text-[#CBD5E1] sm:flex-row"
          style={{ color: '#CBD5E1' }}
        >
          <span style={{ color: '#CBD5E1' }}>© 2026 Tulasi Healthcare. All rights reserved.</span>
          <span style={{ color: '#CBD5E1' }}>
            166, 4th Cross Road, JP Nagar 4th Phase, Bengaluru 560078
          </span>
        </div>
      </div>
    </footer>
  );
}
