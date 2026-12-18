import React, { useState } from 'react';
import { X, Menu, Stethoscope, HeartPulse, CalendarCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { TubelightNavBar, type TubelightNavItem } from '@/components/ui/tubelight-navbar';

const NAV_LINKS = [
  { href: '#doctor-heading', label: 'Dr. Anu Yadav', icon: Stethoscope },
  { href: '#concerns-section', label: 'Concerns', icon: HeartPulse },
  { href: '#conditions', label: 'OPD Visit', icon: CalendarCheck },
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
    <header id="topbar" role="banner" className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top Dark Announcement Strip */}
      <div className="w-full bg-[#0F1B3D] text-white text-xs sm:text-[13px] py-2 px-4">
        <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          <span className="text-[#DCE4F8]">Consultations available online</span>
          <a
            href="tel:+917707070001"
            data-config="phone-link"
            data-conversion="call"
            className="inline-flex items-center gap-1 font-semibold !text-white hover:underline"
            style={{ color: '#FFFFFF' }}
          >
            <span className="!text-white" style={{ color: '#FFFFFF' }}>
              Call <span data-config="phone-display">+91 77070 70001</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Floating Single Pill Navigation */}
      <div className="px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
        <div
          id="topbar-nav-root"
          className="pointer-events-auto mx-auto max-w-[1260px] flex items-center justify-between gap-4 rounded-full border border-[#E4E0D6] bg-white/95 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_8px_30px_rgba(15,27,61,0.09)]"
        >
          <a href="#top" className="flex items-center gap-2.5 shrink-0 pl-1" style={{ textDecoration: 'none' }}>
            <img
              src="./assets/img/tulasi-logo.webp"
              alt="Tulasi Healthcare"
              width={34}
              height={34}
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-contain"
            />
            <span
              className="text-[1rem] sm:text-[1.06rem] font-semibold tracking-tight text-[#0F1B3D]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Tulasi Healthcare
            </span>
          </a>

          {/* Tubelight Nav Items */}
          <TubelightNavBar items={TUBELIGHT_ITEMS} className="hidden lg:flex" />

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#callback-form"
              style={{ textDecoration: 'none' }}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#C9D3EE] bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0F1B3D] transition-colors hover:bg-[#E8EEF9] hover:border-[#1C3C8C]"
            >
              Book Consultation
            </a>

            <button
              type="button"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E0D6] bg-white text-[#0F1B3D]"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle section links"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden mx-3 mt-1 rounded-2xl border border-[#E4E0D6] bg-white px-4 py-3 shadow-lg">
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
                Book Consultation
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
