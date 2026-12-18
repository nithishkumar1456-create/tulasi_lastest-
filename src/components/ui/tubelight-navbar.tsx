import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TubelightNavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface TubelightNavBarProps {
  items: TubelightNavItem[];
  className?: string;
}

export function TubelightNavBar({ items, className }: TubelightNavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? '');

  return (
    <nav
      aria-label="Primary sections"
      className={cn(
        'flex items-center gap-1 bg-white/80 border border-[#E4E0D6] backdrop-blur-lg py-1 px-1 rounded-full shadow-sm',
        className
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.name;

        return (
          <a
            key={item.name}
            href={item.url}
            onClick={() => setActiveTab(item.name)}
            style={{ textDecoration: 'none' }}
            className={cn(
              'relative cursor-pointer text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-1.5 rounded-full transition-colors whitespace-nowrap no-underline',
              isActive
                ? 'text-[#1C3C8C]'
                : 'text-[#0F1B3D]/80 hover:text-[#1C3C8C]'
            )}
          >
            <span className="hidden md:inline">{item.name}</span>
            <span className="md:hidden inline-flex items-center justify-center">
              <Icon size={17} strokeWidth={2.2} />
            </span>

            {isActive && (
              <motion.div
                layoutId="lamp"
                className="absolute inset-0 w-full bg-[#E8EEF9] rounded-full -z-10"
                initial={false}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                }}
              >
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#1C3C8C] rounded-t-full">
                  <div className="absolute w-12 h-5 bg-[#1C3C8C]/25 rounded-full blur-md -top-2 -left-2" />
                  <div className="absolute w-8 h-5 bg-[#1C3C8C]/25 rounded-full blur-md -top-1" />
                  <div className="absolute w-4 h-4 bg-[#1C3C8C]/25 rounded-full blur-sm top-0 left-2" />
                </div>
              </motion.div>
            )}
          </a>
        );
      })}
    </nav>
  );
}
