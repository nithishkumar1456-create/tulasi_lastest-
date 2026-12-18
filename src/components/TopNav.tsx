import React, { useState } from 'react';
import { Phone, X, Menu, Stethoscope, HeartPulse, CalendarCheck, HelpCircle } from 'lucide-react';
import { TubelightNavBar, type TubelightNavItem } from '@/components/ui/tubelight-navbar';

const NAV_LINKS = [
  { href: '#doctor-heading', label: 'Dr. Anu Yadav', icon: Stethoscope },
  { href: '#conditions', label: 'Concerns', icon: HeartPulse },
  { href: '#opd-timings', label: 'OPD Visit', icon: CalendarCheck },
  { href: '#faq-root', label: 'FAQ', icon: HelpCircle },
];

const TUBELIGHT_ITEMS: TubelightNavItem[] = NAV_LINKS.map((l) => ({
  name: l.label,
  url: l.href,
  icon: l.icon,
}));

export function TopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="topbar" id="topbar" role="banner">
      <div
        id="topbar-nav-root"
        className="topbar__inner flex items-center justify-between gap-3 max-w-[1460px] mx-auto"
      >
        <a href="#top" className="nav-brand flex items-center gap-2.5 shrink-0">
          <img
            src="./assets/img/tulasi-logo.webp"
            alt="Tulasi Healthcare"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span
            className="topbar__brand-name text-[1.08rem] font-semibold tracking-tight text-[#0F1B3D]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Tulasi Healthcare
          </span>
        </a>

        {/* Tubelight Pill Navigation */}
        <TubelightNavBar items={TUBELIGHT_ITEMS} className="hidden lg:flex" />

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="tel:+917707070001"
            data-config="phone-link"
            data-conversion="call"
            className="nav-btn-ghost hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[#0F1B3D] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#1C3C8C]" />
            <span data-config="phone-display">+91 77070 70001</span>
          </a>

          <a
            href="#callback-form"
            className="nav-btn-primary hidden sm:inline-flex items-center justify-center rounded-full bg-[#1C3C8C] px-4 py-2 text-sm font-semibold !text-white shadow-sm transition-colors hover:bg-[#0F1B3D]"
            style={{ color: '#FFFFFF' }}
          >
            <span className="!text-white" style={{ color: '#FFFFFF' }}>
              Book OPD
            </span>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E0D6] bg-white text-[#0F1B3D]"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle section links"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4E0D6] bg-white px-4 py-3 shadow-md">
          <nav className="flex flex-col gap-1" aria-label="Mobile sections">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0F1B3D] hover:bg-[#E8EEF9]/60"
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
