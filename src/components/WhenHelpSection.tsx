import React, { useState } from 'react';
import { AlertCircle, Activity, ShieldCheck, ArrowRight } from 'lucide-react';

const WHEN_HELP_ITEMS = [
  {
    subtitle: '01 · PERSISTENT SYMPTOMS',
    badge: 'Persistent Concern',
    title: 'The issue has persisted for a long time',
    desc: 'The issues that you are experiencing are not settling on their own and require immediate clinical assessment and expert intervention.',
    img: './src/assets/images/calm_mind_sanctuary_1796811851537.jpg',
    gradient: 'from-[#0C1E4A] via-[#16337A]/92 to-[#1E429F]/60',
    accentText: 'text-[#38BDF8]',
    badgeBg: 'bg-[#38BDF8]/20 border-[#38BDF8]/40 text-[#BAE6FD]',
    glowBorder: 'border-[#38BDF8]/40 hover:border-[#38BDF8]',
    glowShadow: 'hover:shadow-[0_20px_45px_rgba(28,60,140,0.35)]',
    Icon: AlertCircle,
  },
  {
    subtitle: '02 · WORK, STUDIES & RELATIONSHIPS',
    badge: 'Functional Impact',
    title: 'Daily life is affected',
    desc: 'Your career, academics, sleep patterns, and personal relationships are experiencing a downfall and becoming harder to manage alone.',
    img: './src/assets/images/online_video_consultation_1796811854352.jpg',
    gradient: 'from-[#042F24] via-[#0D7355]/92 to-[#16845B]/60',
    accentText: 'text-[#34D399]',
    badgeBg: 'bg-[#34D399]/20 border-[#34D399]/40 text-[#A7F3D0]',
    glowBorder: 'border-[#34D399]/40 hover:border-[#34D399]',
    glowShadow: 'hover:shadow-[0_20px_45px_rgba(16,185,129,0.35)]',
    Icon: Activity,
  },
  {
    subtitle: '03 · TREATMENT REVIEW',
    badge: 'Medication Check',
    title: 'Medication management is inadequate',
    desc: 'If you have moved to Bangalore and feel current medication or treatment is inadequate, a structured psychiatric review brings clarity.',
    img: './src/assets/images/family_support_lounge_1796811852478.jpg',
    gradient: 'from-[#240B48] via-[#5B21B6]/92 to-[#7C3AED]/60',
    accentText: 'text-[#C084FC]',
    badgeBg: 'bg-[#C084FC]/20 border-[#C084FC]/40 text-[#E9D5FF]',
    glowBorder: 'border-[#C084FC]/40 hover:border-[#C084FC]',
    glowShadow: 'hover:shadow-[0_20px_45px_rgba(124,58,237,0.35)]',
    Icon: ShieldCheck,
  },
];

export function WhenHelpSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="when-help" className="go-when-help" aria-labelledby="when-help-heading">
      <div className="container">
        <div className="go-when-help__head mb-8 sm:mb-10">
          <p className="go-eyebrow">When to Reach Out</p>
          <h2 id="when-help-heading" className="go-display-title">
            When a best psychiatrist in Bangalore can help
          </h2>
          <p className="go-when-help__lead text-base sm:text-[17px] text-[#475569] max-w-2xl mt-2">
            Early psychiatric consultation prevents symptom escalation. Here are three common moments people reach out for structured care.
          </p>
        </div>

        {/* Hover-Reveal Spotlight Cards with Color Design & Blur Other */}
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {WHEN_HELP_ITEMS.map((card, idx) => {
            const isHovered = hoveredIdx === idx;
            const isOther = hoveredIdx !== null && hoveredIdx !== idx;
            const Icon = card.Icon;

            return (
              <a
                key={card.title}
                href="#callback-form"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                style={{ textDecoration: 'none' }}
                className={`group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[22px] p-6 sm:p-7 border transition-all duration-300 cursor-pointer no-underline ${
                  card.glowBorder
                } ${card.glowShadow} ${
                  isHovered
                    ? 'scale-[1.03] z-20 opacity-100 filter-none shadow-2xl ring-2 ring-white/50'
                    : isOther
                    ? 'scale-[0.99] opacity-80'
                    : 'scale-100 opacity-100 filter-none shadow-md'
                }`}
              >
                {/* Background Photo */}
                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 scale-105"
                />

                {/* Rich Color Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${card.gradient} transition-opacity duration-300 ${
                    isHovered ? 'opacity-95' : 'opacity-88'
                  }`}
                  aria-hidden="true"
                />

                {/* Card Content */}
                <div className="relative z-10 flex flex-col gap-3">
                  {/* Glowing Top Badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur-xs ${card.badgeBg}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{card.badge}</span>
                    </span>
                    <span className={`text-xs font-bold tracking-wider ${card.accentText}`}>
                      {card.subtitle.split(' · ')[0]}
                    </span>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold !text-white tracking-[-0.015em] leading-snug"
                    style={{ color: '#FFFFFF' }}
                  >
                    {card.title}
                  </h3>

                  <div className={`grid transition-all duration-300 ease-in-out ${
                    isHovered ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0 overflow-hidden'
                  }`}>
                    <div className="overflow-hidden">
                      <p className="text-sm text-white/90 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80 group-hover:text-white">
                    <span>Clinical consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
