import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer
      id="site-footer-root"
      className="border-t border-white/15 bg-[#16337A] !text-white"
      style={{ backgroundColor: '#16337A', color: '#FFFFFF' }}
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/img/tulasi-logo.webp"
                alt="Tulasi Healthcare"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg bg-white p-1 object-contain"
              />
              <span
                className="text-base font-bold !text-white"
                style={{ color: '#FFFFFF' }}
              >
                Tulasi Healthcare
              </span>
            </div>
            <span
              className="text-xs !text-[#CBD5E1]"
              style={{ color: '#CBD5E1', fontSize: '0.8125rem' }}
            >
              NABH-accredited psychiatric care since 2002 · © 2026
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span
              className="inline-flex items-center gap-1.5 text-xs !text-[#CBD5E1]"
              style={{ color: '#CBD5E1', fontSize: '0.8125rem' }}
            >
              <MapPin
                className="h-3.5 w-3.5 shrink-0 !text-white"
                style={{ color: '#FFFFFF' }}
                aria-hidden="true"
              />
              <span>166, 4th Cross Road, JP Nagar 4th Phase, Bengaluru 560078</span>
            </span>
            <a
              href="tel:+917707070001"
              data-config="phone-link"
              data-conversion="call"
              className="inline-flex items-center gap-1.5 text-sm font-semibold !text-white hover:underline whitespace-nowrap"
              style={{ color: '#FFFFFF' }}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span data-config="phone-display">+91 77070 70001</span>
            </a>
            <a
              href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
              data-config="whatsapp-link"
              data-conversion="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold !text-white hover:underline whitespace-nowrap"
              style={{ color: '#FFFFFF' }}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
