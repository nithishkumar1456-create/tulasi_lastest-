import React from 'react';
import { ArrowUp } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer
      id="site-footer-root"
      className="hidden md:block border-t border-white/15 bg-[#0F1B3D] !text-white"
      style={{ backgroundColor: '#0F1B3D', color: '#FFFFFF' }}
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1180px] px-5 py-4 md:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="./assets/img/tulasi-logo.webp"
              alt="Tulasi Healthcare"
              width={28}
              height={28}
              className="h-7 w-7 rounded-md bg-white p-0.5 object-contain shrink-0"
            />
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span
                className="text-sm font-bold !text-white"
                style={{ color: '#FFFFFF' }}
              >
                Tulasi Healthcare
              </span>
              <span
                className="text-xs !text-[#C7DCFF]"
                style={{ color: '#C7DCFF' }}
              >
                · NABH-accredited psychiatric care since 2002
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-5 text-xs">
            <span
              className="!text-[#C7DCFF]"
              style={{ color: '#C7DCFF' }}
            >
              © 2026 Tulasi Healthcare · JP Nagar, Bengaluru
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-semibold !text-white hover:underline whitespace-nowrap"
              style={{ color: '#FFFFFF' }}
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
