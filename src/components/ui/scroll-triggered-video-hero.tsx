'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ChevronRight } from 'lucide-react';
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
  subtitle: 'Enhance your well-being with our psychiatrist in Bangalore',
  videoUrl:
    './assets/aistudio/7200765-uhd_3840_2160_25fps_6b192ee5.mp4',
  fallbackUrl: './footer-background.mp4',
  description:
    'Private, unhurried psychiatric consultations at JP Nagar 4th Phase or online. Dr. Anu Yadav evaluates adults, children, adolescents, and families—backed by Tulasi Healthcare’s 25+ years of clinical care.',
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
  eyebrow: string;
  name: string;
  role: string;
  credentials: string;
  image?: string;
  imageAlt: string;
  initials: string;
  pills: { label: string; className: string }[];
  schedules: { days: string; hours: string }[];
  ctaLabel: string;
}

const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-anu-yadav',
    eyebrow: 'Your psychiatrist at the Bangalore OPD',
    name: 'Dr. Anu Yadav',
    role: 'Consultant Psychiatrist · 9+ years of experience',
    credentials: 'MBBS, MD Psychiatry',
    image: './assets/aistudio/dr-anu_4e8b1617.jpg',
    imageAlt: 'Dr. Anu Yadav, Consultant Psychiatrist at Tulasi Healthcare Bangalore',
    initials: 'AY',
    pills: [
      { label: 'Anxiety', className: 'bg-[#EEF4FF] border-[#D6E4FF] text-[#1D4ED8]' },
      { label: 'OCD', className: 'bg-[#F5F0FF] border-[#E4D9FF] text-[#6D28D9]' },
      { label: 'Phobias', className: 'bg-[#ECFDF5] border-[#C6F6D5] text-[#15803D]' },
      { label: 'Psychotic Disorders', className: 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]' },
      { label: 'ADHD', className: 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]' },
      { label: 'Autism Spectrum Disorder', className: 'bg-[#F0FDFA] border-[#CCFBF1] text-[#0F766E]' },
    ],
    schedules: [
      { days: 'Monday, Wednesday & Friday', hours: '3:00 PM – 7:00 PM' },
      { days: 'Tuesday, Thursday & Saturday', hours: '11:00 AM – 2:00 PM' },
    ],
    ctaLabel: 'Book with Dr. Anu Yadav',
  },
  {
    id: 'dr-chaitanya',
    eyebrow: 'Online & Kannada-speaking Psychiatrist',
    name: 'Dr. Chaitanya',
    role: 'Consultant Psychiatrist · Speaks Kannada & English',
    credentials: 'MBBS, MD Psychiatry · Online Video & Clinic OPD',
    imageAlt: 'Dr. Chaitanya, Consultant Psychiatrist at Tulasi Healthcare Bangalore',
    initials: 'DC',
    pills: [
      { label: 'Kannada Consultations', className: 'bg-[#EEF4FF] border-[#D6E4FF] text-[#1D4ED8]' },
      { label: 'Online Video OPD', className: 'bg-[#ECFDF5] border-[#C6F6D5] text-[#15803D]' },
      { label: 'Depression & Mood', className: 'bg-[#F5F0FF] border-[#E4D9FF] text-[#6D28D9]' },
      { label: 'Anxiety & Stress', className: 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]' },
      { label: 'Sleep Disorders', className: 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]' },
      { label: 'Adult Psychiatry', className: 'bg-[#F0FDFA] border-[#CCFBF1] text-[#0F766E]' },
    ],
    schedules: [
      { days: 'Online Video OPD', hours: 'Mon – Sat · By Appointment' },
      { days: 'Languages Spoken', hours: 'Kannada, English & Hindi' },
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
        'hero-scroll-root relative min-h-[calc(100dvh-64px)] w-full overflow-hidden bg-black',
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
      <div className="relative z-30 flex min-h-[calc(100dvh-64px)] w-full items-center justify-start px-5 py-16 md:px-10 lg:px-14">
        <motion.div
          variants={textContainer}
          initial="hidden"
          animate="visible"
          className="w-full max-w-4xl mr-auto"
        >
          <div className="overflow-hidden py-1 mb-5">
            <motion.h1
              id="hero-main-heading"
              variants={textReveal}
              className="hero-scroll__h1 max-w-4xl text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
            >
              {HERO_CHAPTER.subtitle}
            </motion.h1>
          </div>

          <motion.div
            variants={fadeIn}
            className="max-w-2xl p-5 sm:p-6 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-2xl"
          >
            <p className="hero-scroll__desc text-base sm:text-[17px] text-[#E6EEF9] leading-relaxed">
              {HERO_CHAPTER.description}
            </p>

            <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.value}>
                  <p className="hero-scroll__metric-val text-sm sm:text-base font-bold text-white tabular-nums">
                    {item.isFee ? (
                      <>
                        ₹<span data-config="fee">1,000</span>
                      </>
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="hero-scroll__metric-lbl text-xs text-[#C7DCFF] mt-0.5 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={scrollToDoctor}
              className="hero-scroll__explore group inline-flex items-center gap-3 text-white font-semibold cursor-pointer pl-1"
            >
              <span className="relative h-11 w-11 rounded-full border border-white/35 flex items-center justify-center overflow-hidden">
                <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <ChevronRight
                  size={18}
                  className="relative z-10 group-hover:text-[#142D6B] transition-colors duration-300"
                />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E6EEF9]">
                Meet Dr. Anu Yadav
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export function DoctorAndOpdSection() {
  return (
    <section
      id="doctor-heading"
      className="bg-white border-b border-[#E2E8F0]"
      aria-labelledby="doctor-showcase-title"
    >
      {/* Anchor for any OPD timings links */}
      <div id="opd-timings" className="sr-only" aria-hidden="true" />

      {/* Main Doctor Profiles & OPD Schedule */}
      <div className="container max-w-[1180px] divide-y divide-[#E2E8F0]">
        {DOCTORS.map((doctor, index) => (
          <div
            key={doctor.id}
            className="py-14 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            {/* Photo Column (Left for index 0, Right for index 1) */}
            <div
              className={cn(
                'lg:col-span-4 flex justify-center',
                index % 2 === 1
                  ? 'lg:order-2 lg:justify-end'
                  : 'lg:order-1 lg:justify-start'
              )}
            >
              <div className="w-full max-w-[360px] overflow-hidden rounded-2xl shadow-[0_20px_50px_-12px_rgba(20,45,107,0.22)] bg-white">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    className="w-full aspect-square object-cover object-top block"
                    loading="eager"
                  />
                ) : (
                  <div className="w-full aspect-square bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#E2E8F0] flex flex-col items-center justify-center p-8 text-center">
                    <div className="h-24 w-24 rounded-full bg-[#14357A] text-white flex items-center justify-center text-3xl font-bold tracking-tight shadow-md">
                      {doctor.initials}
                    </div>
                    <p className="mt-4 text-lg font-bold text-[#14357A]">
                      {doctor.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#475569]">
                      Kannada · Online &amp; Clinic OPD
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Details Column: Specialisations, Timings & CTA */}
            <div
              className={cn(
                'lg:col-span-8 flex flex-col items-start',
                index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
              )}
            >
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#254694]">
                {doctor.eyebrow}
              </p>

              <h2
                id={index === 0 ? 'doctor-showcase-title' : undefined}
                className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14357A] tracking-[-0.02em] leading-[1.15]"
              >
                {doctor.name}
              </h2>

              <p className="mt-2 text-base sm:text-[17px] font-semibold text-[#334155]">
                {doctor.role}
              </p>

              <p className="mt-2 text-sm text-[#64748B]">
                {doctor.credentials}
              </p>

              {/* Specialisation Pills */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {doctor.pills.map((pill) => (
                  <span
                    key={pill.label}
                    className={cn(
                      'rounded-full border px-3.5 py-1 text-xs sm:text-[13px] font-medium',
                      pill.className
                    )}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>

              {/* OPD Schedule Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[660px]">
                {doctor.schedules.map((slot) => (
                  <div
                    key={slot.days}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4"
                  >
                    <p className="text-sm font-semibold text-[#1E3A8A]">
                      {slot.days}
                    </p>
                    <p className="mt-1.5 text-sm sm:text-[15px] font-bold text-[#15803D] tabular-nums">
                      {slot.hours}
                    </p>
                  </div>
                ))}
              </div>

              {/* Primary CTA */}
              <div className="mt-6">
                <a
                  href="#callback-form"
                  className="inline-flex items-center justify-center rounded-lg bg-[#1A3B84] px-6 py-3.5 text-sm sm:text-[15px] font-semibold !text-white shadow-sm transition-colors hover:bg-[#142D6B]"
                  style={{ color: '#FFFFFF' }}
                >
                  <span className="!text-white" style={{ color: '#FFFFFF' }}>
                    {doctor.ctaLabel}
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
