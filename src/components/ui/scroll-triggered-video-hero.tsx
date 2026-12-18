'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroChapter {
  id: string;
  anchorId?: string;
  label: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  fallbackUrl: string;
  description: string;
}

const HERO_CHAPTER = {
  id: '01',
  label: 'Hero Highlights',
  title: 'JP Nagar OPD',
  subtitle:
    'Enhance your well-being with our psychiatrist in Bangalore services at JP Nagar clinic',
  videoUrl: './assets/hero-bg.mp4',
  fallbackUrl: './footer-background.mp4',
  description:
    'Connect with Dr. Anu Yadav (MD psychiatry, holding nine years of experience) for a detailed assessment, diagnosis, medication, review, and follow up. She looks into all age groups and family concerns as well.',
  bullets: [
    'Monday to Saturday, 10:00 am to 5:00 pm',
    '₹1,000 for a 20-minute consultation',
    'Private, confidential consultations',
  ],
  footerNote:
    'Part of Tulasi Healthcare, providing psychiatric care for 25+ years, with 225-bed hospitals in Delhi NCR.',
};

const NEXT_SECTION_CHAPTERS: HeroChapter[] = [
  {
    id: '02',
    anchorId: 'doctor-heading',
    label: 'About the Doctor',
    title: 'Dr. Anu Yadav',
    subtitle: 'Dr. Anu Yadav — Consultant Psychiatrist',
    videoUrl:
      'https://cdn.21st.dev/assets/mirror/13/130f3cb22e97770a1e0a2c66893bf5b63a1c21fd47598839a04d3af34c9da165.mp4',
    fallbackUrl: './footer-background.mp4',
    description:
      'MBBS, MD Psychiatry with 9+ years of clinical experience. Provides thorough diagnostic evaluation, medication review, and long-term follow-up across all age groups and family concerns.',
  },
  {
    id: '03',
    anchorId: 'opd-timings',
    label: 'OPD Timings',
    title: 'OPD Schedule',
    subtitle: 'OPD timings & direct booking in JP Nagar',
    videoUrl: './assets/aistudio/5203510-hd_1920_1080_30fps_bf52f02a.mp4',
    fallbackUrl: './footer-background.mp4',
    description:
      'Visit us at 166, 4th Cross Road, opposite Clarence Public School, JP Nagar 4th Phase, or choose an online video slot. ₹1,000 for a 20-minute consultation.',
  },
];

const HERO_HIGHLIGHTS = [
  { value: 'Mon – Sat', label: '10:00 am – 5:00 pm OPD' },
  { value: '₹1,000', label: '20-minute consultation', isFee: true },
  { value: 'JP Nagar 4th Phase', label: 'Opposite Clarence Public School' },
  { value: 'Clinic or Online', label: 'Private & confidential care' },
];

interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  image?: string;
  imageAlt: string;
  pills: string[];
  details: { label: string; value: string }[];
  ctaLabel: string;
}

const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-anu-yadav',
    name: 'Dr. Anu Yadav',
    role: 'Consultant Psychiatrist · 9+ years of experience',
    credentials: 'MBBS, MD Psychiatry',
    image: './assets/aistudio/dr-anu_4e8b1617.jpg',
    imageAlt: 'Dr. Anu Yadav, Consultant Psychiatrist at Tulasi Healthcare Bangalore',
    pills: [
      'Anxiety',
      'OCD',
      'Phobias',
      'Psychotic disorders',
      'ADHD',
      'Autism spectrum disorder',
    ],
    details: [
      { label: 'Mon, Wed, Fri', value: '3:00 pm to 7:00 pm' },
      { label: 'Tue, Thu, Sat', value: '11:00 am to 2:00 pm' },
    ],
    ctaLabel: 'Book with Dr. Anu Yadav',
  },
  {
    id: 'dr-chaitanya',
    name: 'Dr. Chaitanya',
    role: 'Consultant Psychiatrist',
    credentials: 'MBBS, MD Psychiatry',
    image: './assets/img/dr-chaitanya.avif',
    imageAlt: 'Dr. Chaitanya, Consultant Psychiatrist at Tulasi Healthcare Bangalore',
    pills: [
      'Depression and mood',
      'Anxiety and stress',
      'Sleep disorders',
      'Adult psychiatry',
    ],
    details: [
      { label: 'Speaks', value: 'Kannada, English and Hindi' },
      { label: 'Mon – Sat', value: 'By appointment, online video or clinic' },
    ],
    ctaLabel: 'Book with Dr. Chaitanya',
  },
];

const textContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const textReveal = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.2, ease: 'easeOut' as const },
  },
};

const FilmGrain = () => (
  <div className="pointer-events-none absolute inset-0 z-20 opacity-[0.06] mix-blend-overlay">
    <div
      className="absolute inset-0 h-full w-full"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
      }}
    />
  </div>
);

const VideoBackground = ({
  chapters,
  currentChapterIndex,
}: {
  chapters: HeroChapter[];
  currentChapterIndex: number;
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      if (index === currentChapterIndex) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });
  }, [currentChapterIndex]);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-black">
      {chapters.map((chapter, index) => (
        <motion.div
          key={chapter.id}
          initial={{ opacity: index === 0 ? 1 : 0 }}
          animate={{
            opacity: index === currentChapterIndex ? 1 : 0,
            zIndex: index === currentChapterIndex ? 10 : 0,
          }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full"
        >
          <video
            ref={(el) => {
              videoRefs.current[index] = el;
            }}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={(e) => {
              const video = e.currentTarget;
              video.muted = true;
              if (index === currentChapterIndex && video.paused) {
                video.play().catch(() => {});
              }
            }}
          >
            <source src={chapter.videoUrl} type="video/mp4" />
            <source src={chapter.fallbackUrl} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      ))}
      <FilmGrain />
    </div>
  );
};

export interface ScrollTriggeredVideoHeroProps {
  className?: string;
}

export default function ScrollTriggeredVideoHero({
  className,
}: ScrollTriggeredVideoHeroProps) {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  const scrollToDoctor = () => {
    const target = document.getElementById('doctor-heading');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={cn(
        'hero-scroll-root relative min-h-0 lg:min-h-[calc(100dvh-64px)] w-full overflow-hidden bg-black',
        className
      )}
    >
      {/* Hero Background Video */}
      <div className="absolute inset-0 h-full w-full overflow-hidden bg-black">
        <video
          ref={heroVideoRef}
          className="h-full w-full object-cover filter blur-[6px] scale-105"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={(e) => {
            const video = e.currentTarget;
            video.muted = true;
            if (video.paused) {
              video.play().catch(() => {});
            }
          }}
        >
          <source src={HERO_CHAPTER.videoUrl} type="video/mp4" />
          <source src={HERO_CHAPTER.fallbackUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <FilmGrain />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-30 flex min-h-0 lg:min-h-[100dvh] w-full items-center pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div className="w-full px-5 sm:px-8 lg:px-[88px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <motion.div
              variants={textContainer}
              initial="hidden"
              animate="visible"
              className="lg:col-span-8 w-full"
            >
              <div className="overflow-hidden py-1 mb-8 sm:mb-10">
                <motion.h1
                  id="hero-main-heading"
                  variants={textReveal}
                  className="hero-scroll__h1 max-w-none text-[1.75rem] sm:text-4xl lg:text-[2.35rem] xl:text-[2.65rem] font-semibold text-white tracking-[-0.02em] leading-[1.15]"
                  style={{ fontFamily: 'var(--font-heading)', textWrap: 'pretty' }}
                >
                  {HERO_CHAPTER.subtitle}
                </motion.h1>
              </div>

              <motion.div
                variants={fadeIn}
                className="max-w-2xl p-7 sm:p-9 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-2xl"
              >
                <p className="hero-scroll__desc text-base sm:text-[17px] text-[#E6EEF9] leading-relaxed">
                  {HERO_CHAPTER.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-white/15 flex flex-col gap-2.5 text-sm sm:text-base text-white">
                  {HERO_CHAPTER.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#C7DCFF]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="mt-9 sm:mt-10 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#callback-form"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm sm:text-base font-semibold !text-[#1C3C8C] shadow-md transition hover:bg-[#E8EEF9]"
                  style={{ color: '#1C3C8C' }}
                >
                  <span className="!text-[#1C3C8C]" style={{ color: '#1C3C8C' }}>
                    Request appointment
                  </span>
                </a>

                <a
                  href="tel:+917707070001"
                  data-config="phone-link"
                  data-conversion="call"
                  className="inline-flex items-center justify-center rounded-xl border border-white/60 bg-white/10 px-5 py-3 text-sm sm:text-base font-semibold !text-white backdrop-blur-xs transition hover:bg-white/20"
                  style={{ color: '#FFFFFF' }}
                >
                  <span className="!text-white" style={{ color: '#FFFFFF' }}>
                    Call <span data-config="phone-display">+91 77070 70001</span>
                  </span>
                </a>

                <a
                  href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
                  data-config="whatsapp-link"
                  data-conversion="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-white/60 bg-white/10 px-5 py-3 text-sm sm:text-base font-semibold !text-white backdrop-blur-xs transition hover:bg-white/20"
                  style={{ color: '#FFFFFF' }}
                >
                  <span className="!text-white" style={{ color: '#FFFFFF' }}>
                    WhatsApp us
                  </span>
                </a>
              </motion.div>

              <motion.p
                variants={fadeIn}
                className="mt-6 max-w-xl text-xs sm:text-sm text-[#DCE4F8] leading-relaxed"
              >
                {HERO_CHAPTER.footerNote}
              </motion.p>
            </motion.div>

            {/* Right Column: JP Nagar Clinic Entrance Photo */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="lg:col-span-4 w-full"
            >
              <div className="w-full aspect-[4/3] overflow-hidden rounded-[20px] border border-white/20 bg-[#E8EEF9] shadow-2xl">
                <img
                  src="./assets/img/hero-clinic.webp"
                  alt="Tulasi Healthcare JP Nagar consultation room"
                  style={{ width: '100%', height: '100%' }}
                  className="!h-full !w-full object-cover object-center block"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

const QUICK_FACTS = [
  { title: 'Mon to Sat', subtitle: 'Clinic OPD, 10 am to 5 pm' },
  { title: '₹1,000', subtitle: '20-minute consultation', isFee: true },
  { title: 'JP Nagar', subtitle: 'Opposite Clarence Public School' },
  { title: 'Clinic or online', subtitle: 'Choose what suits your schedule' },
];

export function DoctorAndOpdSection() {
  return (
    <>
      {/* Quick Facts Strip Below Hero */}
      <section className="bg-white border-b border-[#E4E0D6]" aria-label="OPD quick facts">
        <div className="container max-w-[1460px] py-6 sm:py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.title}>
                <p
                  className="text-[22px] sm:text-[26px] font-bold leading-[1.15] text-[#0F1B3D] tabular-nums"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 700 }}
                >
                  {fact.isFee ? (
                    <>
                      ₹<span data-config="fee">1,000</span>
                    </>
                  ) : (
                    fact.title
                  )}
                </p>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-[15px] leading-snug text-[#4A5470]">
                  {fact.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="doctor-heading"
        className="bg-[#E8EEF9] border-b border-[#DCE4F5] py-10 sm:py-20"
        aria-labelledby="doctor-showcase-title"
      >
      {/* Anchor for any OPD timings links */}
      <div id="opd-timings" className="sr-only" aria-hidden="true" />

      <div className="container max-w-[1460px]">
        {/* Section Header */}
        <div className="mb-6 sm:mb-10 w-full">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#1C3C8C]">
            Your psychiatrists
          </p>
          <h2
            id="doctor-showcase-title"
            className="mt-2 text-2xl sm:text-4xl font-semibold text-[#0F1B3D] tracking-[-0.02em] leading-[1.15] lg:whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Two consultant psychiatrists, at the clinic and online
          </h2>
        </div>

        {/* Two Side-by-Side Doctor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="rounded-2xl border border-[#DCE4F5] bg-white p-5 sm:p-7 shadow-[0_6px_28px_rgba(15,27,61,0.06)] flex flex-col sm:flex-row gap-5 sm:gap-6 items-start"
            >
              {/* Doctor Portrait */}
              <div className="w-full max-w-[220px] mx-auto sm:mx-0 sm:w-[170px] md:w-[185px] shrink-0 overflow-hidden rounded-xl bg-[#E8EEF9] aspect-[3/4]">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    style={{ width: '100%', height: '100%' }}
                    className="!h-full !w-full object-cover object-top block"
                    loading="eager"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center p-4 text-center">
                    <span className="text-xs font-medium text-[#33427A]">
                      Photo: {doctor.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Doctor Content */}
              <div className="min-w-0 flex-1 flex flex-col items-start h-full">
                <h3
                  className="text-xl sm:text-2xl font-semibold text-[#0F1B3D] tracking-[-0.015em] leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {doctor.name}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#3E4A6B] leading-snug">
                  {doctor.role}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5470]">
                  {doctor.credentials}
                </p>

                {/* Specialisation Pills */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {doctor.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-[#E8EEF9] px-3 py-1 text-[11px] sm:text-xs font-medium text-[#1C3C8C]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Timings / Languages */}
                <div className="mt-4 space-y-1.5 text-xs sm:text-[13px] text-[#4A5470]">
                  {doctor.details.map((item) => (
                    <p key={item.label} className="leading-snug">
                      <strong className="font-semibold text-[#0F1B3D]">
                        {item.label}
                      </strong>{' '}
                      · {item.value}
                    </p>
                  ))}
                </div>

                {/* Primary CTA */}
                <div className="mt-5 pt-1">
                  <a
                    href="#callback-form"
                    className="inline-flex items-center justify-center rounded-xl bg-[#1C3C8C] px-5 py-2.5 text-xs sm:text-sm font-semibold !text-white shadow-xs transition-colors hover:bg-[#0F1B3D]"
                    style={{ color: '#FFFFFF' }}
                  >
                    <span className="!text-white" style={{ color: '#FFFFFF' }}>
                      {doctor.ctaLabel}
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
