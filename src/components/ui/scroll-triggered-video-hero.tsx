'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import {
  Award,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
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
    'https://cdn.21st.dev/assets/mirror/5d/5d00d3f51a1f753bb8f106955b9e116d86e82f34b173166ee79275ab10e670b1.mp4',
  fallbackUrl: '/footer-background.mp4',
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

const SPECIALISATIONS = [
  'Anxiety',
  'OCD',
  'Phobias',
  'Psychotic Disorders',
  'ADHD',
  'Autism Spectrum Disorder',
];

const OPD_SCHEDULE = [
  {
    days: 'Monday, Wednesday & Friday',
    hours: '3:00 PM – 7:00 PM',
  },
  {
    days: 'Tuesday, Thursday & Saturday',
    hours: '11:00 AM – 2:00 PM',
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
          className="h-full w-full object-cover"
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
    <>
      {/* Dr. Anu Yadav Section */}
      <section
        id="doctor-heading"
        className="bg-white py-16 sm:py-24 border-b border-[#E2E8F0]"
        aria-labelledby="doctor-showcase-title"
      >
        <div className="container max-w-[1180px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <p className="go-eyebrow mb-2">About the Doctor</p>
                <h2
                  id="doctor-showcase-title"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142D6B] tracking-[-0.025em] leading-[1.12]"
                >
                  Dr. Anu Yadav — Consultant Psychiatrist
                </h2>
              </div>

              <div className="p-6 rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] shadow-sm">
                <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
                  Connect with Dr. Anu Yadav (MBBS, MD Psychiatry, holding 9+ years of
                  experience) for a detailed assessment, diagnosis, medication review, and
                  follow-up. She evaluates all age groups and family concerns, backed by Tulasi
                  Healthcare’s 25+ years of psychiatric care and 225-bed hospitals in Delhi NCR.
                </p>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#142D6B] mb-2.5">
                    Clinical Specialisations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SPECIALISATIONS.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#142D6B]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <a
                  href="#opd-timings"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#16337A] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#10245C] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#16337A] focus:ring-offset-2 cursor-pointer"
                >
                  <Clock className="h-5 w-5 text-[#C7DCFF]" aria-hidden="true" />
                  <span className="text-white">View OPD Timings</span>
                  <ChevronRight className="h-5 w-5 text-[#C7DCFF]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[440px] rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-3 shadow-lg">
                <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#142D6B]">
                  <img
                    src="./assets/aistudio/dr-anu_4e8b1617.jpg"
                    alt="Dr. Anu Yadav, Consultant Psychiatrist at Tulasi Healthcare Bangalore"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-[#142D6B]">Dr. Anu Yadav</p>
                    <p className="text-xs text-[#52607A]">
                      MBBS, MD Psychiatry · JP Nagar, Bangalore
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#142D6B] shrink-0">
                    <Award className="h-3.5 w-3.5 text-[#16337A]" />
                    9+ Yrs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPD Timings Section */}
      <section
        id="opd-timings"
        className="bg-white py-16 sm:py-24 border-b border-[#E2E8F0]"
        aria-labelledby="opd-timings-heading"
      >
        <div className="container max-w-4xl">
          <div className="flex flex-col gap-6">
            <div>
              <p className="go-eyebrow mb-2">OPD Schedule &amp; Booking</p>
              <h2
                id="opd-timings-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142D6B] tracking-[-0.025em] leading-[1.12]"
              >
                OPD timings &amp; direct booking in JP Nagar
              </h2>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
              <p className="text-base text-[#475569] leading-relaxed mb-6">
                Visit us at 166, 4th Cross Road, opposite Clarence Public School, JP Nagar 4th Phase,
                or choose an online video slot. ₹1,000 for a 20-minute consultation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {OPD_SCHEDULE.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#16337A] text-white">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#52607A]">{slot.days}</p>
                      <p className="text-base font-bold text-[#142D6B] tabular-nums mt-0.5">
                        {slot.hours}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#16337A] shrink-0" />
                  <span>MBBS, MD Psychiatry</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#16337A] shrink-0" />
                  <span>25+ Years Legacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#16337A] shrink-0" />
                  <span>JP Nagar 4th Phase</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#16337A] shrink-0" />
                  <span>₹1,000 · 20-min OPD</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#callback-form"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#16337A] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#10245C] hover:shadow-xl cursor-pointer"
              >
                <Calendar className="h-5 w-5 text-[#C7DCFF]" aria-hidden="true" />
                <span className="text-white">Book with Dr. Anu Yadav</span>
                <ChevronRight className="h-5 w-5 text-[#C7DCFF]" aria-hidden="true" />
              </a>

              <a
                href="tel:+917707070001"
                data-config="phone-link"
                data-conversion="call"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#142D6B] shadow-sm transition hover:bg-[#F6F8FC]"
              >
                <Phone className="h-4 w-4 text-[#16337A]" />
                <span>
                  Call <span data-config="phone-display">+91 77070 70001</span>
                </span>
              </a>

              <a
                href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
                data-config="whatsapp-link"
                data-conversion="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#16845B] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#126B4A] hover:shadow-xl cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 text-white" aria-hidden="true" />
                <span className="text-white">WhatsApp us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
