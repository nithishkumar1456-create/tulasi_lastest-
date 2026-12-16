import React, { useState } from 'react';
import { Phone, X, Menu } from 'lucide-react';

const NAV_LINKS = [
  { href: '#doctor-heading', label: 'Dr. Anu Yadav' },
  { href: '#conditions', label: 'Concerns' },
  { href: '#opd-steps-root', label: 'OPD Visit' },
  { href: '#faq-root', label: 'FAQ' },
];

export function TopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="topbar" id="topbar" role="banner">
      <div id="topbar-nav-root" className="topbar__inner flex items-center justify-between gap-3">
        <a href="#top" className="nav-brand flex items-center gap-2.5 shrink-0">
          <img
            src="./assets/img/tulasi-logo.webp"
            alt="Tulasi Healthcare"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="topbar__brand-name text-[1.02rem] font-bold tracking-tight text-[#142D6B]">
            Tulasi Healthcare
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-item rounded-lg px-3 py-2 text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="tel:+917707070001"
            data-config="phone-link"
            data-conversion="call"
            className="nav-btn-ghost hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors"
          >
            <Phone className="h-4 w-4 text-[#1C3C8C]" />
            <span data-config="phone-display">+91 77070 70001</span>
          </a>

          <a
            href="#callback-form"
            className="nav-btn-primary hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition-colors"
          >
            Book OPD
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8E1EE] bg-white text-[#142D6B]"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle section links"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D8E1EE] bg-white px-4 py-3 shadow-md">
          <nav className="flex flex-col gap-1" aria-label="Mobile sections">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#142D6B] hover:bg-[#F6F8FC]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#callback-form"
              className="mt-1 inline-flex items-center justify-center rounded-full bg-[#1C3C8C] px-4 py-2.5 text-sm font-semibold !text-white"
              style={{ color: '#FFFFFF' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="!text-white" style={{ color: '#FFFFFF' }}>
                Book OPD Consultation
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
