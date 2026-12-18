import React, { useEffect, useState } from 'react';
import { Wind, X, CheckCircle2 } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore.';
const MAPS_URL = 'https://share.google/et1erEvh3AgsipStV';

type BreathPhase = {
  label: string;
  seconds: number;
  hint: string;
  scale: number;
};

const REST_SCALE = 0.76;
const PEAK_SCALE = 1.18;

const PHASES: BreathPhase[] = [
  { label: 'Breathe In', seconds: 4, hint: 'Inhale slowly through your nose', scale: PEAK_SCALE },
  { label: 'Hold Gently', seconds: 4, hint: 'Relax your shoulders and jaw', scale: PEAK_SCALE },
  { label: 'Breathe Out', seconds: 6, hint: 'Exhale slowly and unhurriedly', scale: REST_SCALE },
];

export function FloatingSideActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [breatheOpen, setBreatheOpen] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(PHASES[0].seconds);
  const [orbScale, setOrbScale] = useState(REST_SCALE);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [appointmentFor, setAppointmentFor] = useState('Myself');
  const [visitType, setVisitType] = useState('Clinic visit, JP Nagar');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleHashLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href="#callback-form"]');
      if (anchor) {
        e.preventDefault();
        setSubmitted(false);
        setErrors({});
        setIsOpen(true);
      }
    };

    document.addEventListener('click', handleHashLinkClick);
    return () => document.removeEventListener('click', handleHashLinkClick);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!breatheOpen) return;
    setPhaseIdx(0);
    setCount(PHASES[0].seconds);
    setOrbScale(REST_SCALE);

    // Trigger expansion on next frame so the very first "Breathe In" animates from 0.76 -> 1.18
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setOrbScale(PHASES[0].scale);
      });
    });

    let currentPhase = 0;
    let remaining = PHASES[0].seconds;

    const timer = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        currentPhase = (currentPhase + 1) % PHASES.length;
        remaining = PHASES[currentPhase].seconds;
        setPhaseIdx(currentPhase);
        setOrbScale(PHASES[currentPhase].scale);
      }
      setCount(remaining);
    }, 1000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBreatheOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [breatheOpen]);

  const currentPhase = PHASES[phaseIdx];

  const openModal = () => {
    setSubmitted(false);
    setErrors({});
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <nav
        id="quick-actions-rail"
        aria-label="Quick actions"
        className="quick-dock fixed right-4 bottom-20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-40"
      >
        {/* 1. Request Call Back (Apple Phone icon) */}
        <div className="quick-dock__slot group relative flex items-center justify-end">
          <span className="quick-dock__tooltip pointer-events-none hidden md:flex items-center gap-1.5">
            <span>Request Call Back</span>
          </span>
          <button
            type="button"
            onClick={openModal}
            aria-label="Request Call Back"
            title="Request Call Back"
            className="quick-dock__btn quick-dock__btn--call"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[22px] w-[22px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
          </button>
        </div>

        {/* 2. WhatsApp (Official WhatsApp emblem) */}
        <div className="quick-dock__slot group relative flex items-center justify-end">
          <span className="quick-dock__tooltip pointer-events-none hidden md:flex items-center gap-1.5">
            <span>WhatsApp Clinic</span>
          </span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-config="whatsapp-link"
            data-conversion="whatsapp"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="quick-dock__btn quick-dock__btn--wa"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-[24px] w-[24px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.16)]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16.01 4.5C9.68 4.5 4.53 9.63 4.53 15.95c0 2.02.53 3.99 1.54 5.73L4.43 27.6l6.08-1.59a11.45 11.45 0 0 0 5.5 1.4h.01c6.32 0 11.47-5.13 11.47-11.45 0-3.06-1.19-5.93-3.36-8.1A11.39 11.39 0 0 0 16.01 4.5Zm0 20.97h-.01a9.5 9.5 0 0 1-4.85-1.33l-.35-.21-3.61.95.96-3.51-.23-.36a9.48 9.48 0 0 1-1.45-5.06c0-5.25 4.28-9.52 9.54-9.52 2.55 0 4.94.99 6.74 2.79a9.46 9.46 0 0 1 2.79 6.73c0 5.25-4.28 9.52-9.53 9.52Zm5.23-7.14c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.22-.62.07-.29-.14-1.21-.45-2.3-1.42-.85-.76-1.43-1.7-1.6-1.98-.17-.29-.02-.44.13-.59.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43s1.03 2.82 1.17 3.01c.14.19 2.02 3.09 4.9 4.33.68.3 1.22.47 1.63.61.69.22 1.31.19 1.81.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33Z" />
            </svg>
          </a>
        </div>

        {/* 3. Directions / Map (Apple Maps palette icon) */}
        <div className="quick-dock__slot group relative flex items-center justify-end">
          <span className="quick-dock__tooltip pointer-events-none hidden md:flex items-center gap-1.5">
            <span>Directions · JP Nagar</span>
          </span>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Directions / Map"
            title="Directions / Map"
            className="quick-dock__btn quick-dock__btn--map"
          >
            <svg
              viewBox="0 0 42 42"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Crisp Apple Maps tile background */}
              <rect width="42" height="42" fill="#F5F3EE" />
              {/* Mint green park zone */}
              <path d="M0 0h22v19L11 26H0V0Z" fill="#5CE07B" />
              {/* Soft blue water strip */}
              <path d="M24 0h18v13H24V0Z" fill="#5AC8FA" />
              {/* Warm amber main road */}
              <path d="M0 24 L26 0 L33 0 L0 31 Z" fill="#FFD452" />
              {/* Crisp white cross streets */}
              <path d="M13 0 L31 42" stroke="#FFFFFF" strokeWidth="4.2" />
              <path d="M0 29 L42 15" stroke="#FFFFFF" strokeWidth="4" />
              {/* Subtle red location pin dot */}
              <circle cx="32" cy="9" r="3.4" fill="#FF3B30" stroke="#FFFFFF" strokeWidth="1.2" />
              {/* Apple Blue circular turn-right navigation badge */}
              <circle cx="24" cy="25" r="10.5" fill="#007AFF" stroke="#FFFFFF" strokeWidth="1.8" />
              <path
                d="M20.5 29v-4.2a2.2 2.2 0 0 1 2.2-2.2h4.6m0 0-2.4-2.4m2.4 2.4-2.4 2.4"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <span className="quick-dock__divider" aria-hidden="true" />

        {/* 4. Breathe (60s Calm Reset) */}
        <div className="quick-dock__slot group relative flex items-center justify-end">
          <span className="quick-dock__tooltip pointer-events-none hidden md:flex items-center gap-1.5">
            <span>60s Calm Breathe</span>
          </span>
          <button
            type="button"
            onClick={() => setBreatheOpen(true)}
            aria-label="Open 60-second calm breathing guide"
            title="Breathe (60s Calm Reset)"
            className="quick-dock__btn quick-dock__btn--breathe"
          >
            <span className="quick-dock__dot" aria-hidden="true" />
            <Wind className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Quick OPD Call-Back Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="relative w-full max-w-md rounded-2xl p-6 shadow-2xl"
            style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close callback dialog"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-slate-100"
              style={{ color: '#475569' }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2
              id="callback-modal-title"
              className="pr-8 text-xl font-bold"
              style={{ color: '#142D6B', fontSize: '1.25rem', lineHeight: '1.3' }}
            >
              Request an OPD Call Back
            </h2>
            <p className="mt-1 text-sm" style={{ color: '#475569', fontSize: '0.875rem' }}>
              Takes 30 seconds. Our team will call you to confirm a slot with Dr. Anu Yadav.
            </p>

            {submitted ? (
              <div
                className="mt-5 rounded-xl p-4"
                style={{ backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0' }}
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: '#059669' }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3
                      className="text-base font-semibold"
                      style={{ color: '#065F46', fontSize: '1rem' }}
                    >
                      Thank you! Request received
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: '#047857', fontSize: '0.875rem' }}>
                      Our team will call you shortly to confirm your {visitType.toLowerCase()} slot.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-lg px-4 py-2 text-sm font-semibold"
                    style={{ backgroundColor: '#16337A', color: '#FFFFFF' }}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="modal-lead-name"
                    className="block text-sm font-medium"
                    style={{ color: '#1E293B' }}
                  >
                    Full name
                  </label>
                  <input
                    id="modal-lead-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#16337A] focus:outline-none"
                    style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                    required
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs" style={{ color: '#DC2626', fontSize: '0.75rem' }}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-lead-phone"
                    className="block text-sm font-medium"
                    style={{ color: '#1E293B' }}
                  >
                    Mobile number
                  </label>
                  <input
                    id="modal-lead-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    autoComplete="tel"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#16337A] focus:outline-none"
                    style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                    required
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs" style={{ color: '#DC2626', fontSize: '0.75rem' }}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-lead-for"
                      className="block text-sm font-medium"
                      style={{ color: '#1E293B' }}
                    >
                      Appointment for
                    </label>
                    <select
                      id="modal-lead-for"
                      value={appointmentFor}
                      onChange={(e) => setAppointmentFor(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#16337A] focus:outline-none"
                      style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                    >
                      <option value="Myself">Myself</option>
                      <option value="My child">My child</option>
                      <option value="Another family member">Another family member</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-lead-visit"
                      className="block text-sm font-medium"
                      style={{ color: '#1E293B' }}
                    >
                      Visit type
                    </label>
                    <select
                      id="modal-lead-visit"
                      value={visitType}
                      onChange={(e) => setVisitType(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#16337A] focus:outline-none"
                      style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                    >
                      <option value="Clinic visit, JP Nagar">Clinic visit, JP Nagar</option>
                      <option value="Online consultation">Online consultation</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{ backgroundColor: '#16337A', color: '#FFFFFF' }}
                >
                  Request a call back
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 60-Second Calm Breathing Modal */}
      {breatheOpen && (
        <div
          className="breathe-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="breathe-modal-title"
          onClick={() => setBreatheOpen(false)}
        >
          <div className="breathe-modal" onClick={(e) => e.stopPropagation()}>
            <div className="breathe-modal__top">
              <div>
                <p className="breathe-modal__eyebrow">60-SECOND CALM RESET</p>
                <h2 id="breathe-modal-title" className="breathe-modal__title">
                  Take a steady breath
                </h2>
              </div>
              <button
                type="button"
                className="breathe-modal__close"
                onClick={() => setBreatheOpen(false)}
                aria-label="Close breathing guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="breathe-modal__stage">
              <div className="breathe-modal__orb-wrap">
                <div
                  className="h-40 w-40 rounded-full"
                  style={{
                    transform: `scale(${orbScale})`,
                    transition: `transform ${
                      currentPhase.label === 'Hold Gently'
                        ? 400
                        : currentPhase.seconds * 1000
                    }ms ease-in-out`,
                    background:
                      'radial-gradient(circle at 35% 35%, #FFFFFF 0%, #D4E4FC 48%, #7CA5E8 100%)',
                    boxShadow: '0 16px 40px rgba(28, 60, 140, 0.22)',
                  }}
                />
                <div className="breathe-modal__orb-overlay">
                  <span className="breathe-modal__count">{count}</span>
                  <span className="breathe-modal__phase">{currentPhase.label}</span>
                </div>
              </div>
            </div>

            <p className="breathe-modal__hint">{currentPhase.hint}</p>

            <div className="breathe-modal__actions">
              <a
                href="tel:+917707070001"
                data-config="phone-link"
                data-conversion="call"
                className="btn btn--primary breathe-modal__btn"
              >
                Call Clinic
              </a>
              <a
                href={WHATSAPP_URL}
                data-config="whatsapp-link"
                data-conversion="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary breathe-modal__btn"
              >
                WhatsApp
              </a>
              <button
                type="button"
                className="btn btn--secondary breathe-modal__btn"
                onClick={() => setBreatheOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
