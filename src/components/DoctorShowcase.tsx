import React from 'react';
import {
  Award,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Building2,
} from 'lucide-react';

const EXPERTISE_AREAS = [
  'Anxiety',
  'OCD',
  'Phobias',
  'Psychotic Disorders',
  'ADHD',
  'Autism Spectrum Disorder',
];

export function DoctorShowcase() {
  return (
    <section
      id="doctor-heading"
      className="doc-showcase"
      aria-labelledby="doctor-showcase-title"
    >
      <div className="doc-showcase__sticky">
        <div className="doc-showcase__bg" aria-hidden="true">
          <span className="doc-showcase__dots" />
        </div>

        <div className="doc-showcase__viewport">
          <div className="doc-showcase__track">
            {/* Slide 1: Meet Dr. Anu Yadav */}
            <div className="doc-showcase__slide">
              <div className="container doc-showcase__inner">
                <div className="doc-showcase__grid">
                  <div className="doc-showcase__visual">
                    <div className="doc-showcase__exp-badge">
                      <span className="doc-showcase__exp-icon" aria-hidden="true">
                        <Award className="h-5 w-5" />
                      </span>
                      <div className="doc-showcase__exp-text">
                        <strong>9+ Years Exp.</strong>
                        <span>MBBS, MD Psychiatry</span>
                      </div>
                    </div>

                    <div className="doc-showcase__arch">
                      <img
                        src="./assets/img/dr-anu-yadav.webp"
                        alt="Dr. Anu Yadav, Consultant Psychiatrist at Tulasi Healthcare Bangalore"
                        width={420}
                        height={520}
                        loading="lazy"
                      />
                    </div>

                    <div className="doc-showcase__nameplate">
                      <p className="doc-showcase__doc-name">Dr. Anu Yadav</p>
                      <p className="doc-showcase__doc-role">
                        Consultant Psychiatrist · 9+ years of experience
                      </p>
                      <span className="doc-showcase__nameplate-rule" aria-hidden="true" />
                      <p className="doc-showcase__doc-qual">
                        MBBS, MD Psychiatry · JP Nagar, Bangalore
                      </p>
                    </div>
                  </div>

                  <div className="doc-showcase__content">
                    <div className="doc-showcase__eyebrow-row">
                      <span className="doc-showcase__eyebrow-line" aria-hidden="true" />
                      <span className="doc-showcase__eyebrow-pill">
                        <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                        Your psychiatrist at the Bangalore OPD
                      </span>
                      <span className="doc-showcase__eyebrow-line" aria-hidden="true" />
                    </div>

                    <h2 id="doctor-showcase-title" className="doc-showcase__heading">
                      Dr. Anu Yadav —{' '}
                      <span className="doc-showcase__accent">Consultant Psychiatrist</span>
                    </h2>

                    <p className="doc-showcase__lead">
                      Connect with Dr. Anu Yadav (MBBS, MD Psychiatry, holding 9+ years of
                      experience) for a detailed assessment, diagnosis, medication review, and
                      follow-up. She looks into all age groups and family concerns as well, backed
                      by Tulasi Healthcare’s 25+ years of psychiatric care and 225-bed hospitals in
                      Delhi NCR.
                    </p>

                    <div className="doc-showcase__block">
                      <p className="doc-showcase__label doc-showcase__label--bar">
                        Clinical Specialisations
                      </p>
                      <div className="doc-showcase__chips">
                        {EXPERTISE_AREAS.map((chip) => (
                          <span key={chip} className="doc-showcase__chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="doc-showcase__cue-row">
                      <button
                        type="button"
                        data-doc-slide="1"
                        className="doc-showcase__cue-btn"
                      >
                        <span>View Dr. Anu Yadav’s OPD Timings</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 2: OPD Timings & Booking */}
            <div className="doc-showcase__slide">
              <div className="container doc-showcase__inner doc-showcase__inner--booking">
                <div className="doc-showcase__booking-head">
                  <div className="doc-showcase__booking-title-row">
                    <div>
                      <p className="go-eyebrow">Dr. Anu Yadav · Consultation Schedule</p>
                      <h2 className="doc-showcase__heading">
                        OPD timings &amp;{' '}
                        <span className="doc-showcase__accent">direct booking</span>
                      </h2>
                      <p className="doc-showcase__lead">
                        In-person OPD consultations at 166, 4th Cross Road, opposite Clarence Public
                        School, JP Nagar 4th Phase, or confidential online video consultations.
                      </p>
                    </div>

                    <button
                      type="button"
                      data-doc-slide="0"
                      className="doc-showcase__cue-btn doc-showcase__cue-btn--back"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back to Profile</span>
                    </button>
                  </div>
                </div>

                <div className="doc-showcase__booking-panel">
                  <div className="doc-showcase__block">
                    <p className="doc-showcase__label doc-showcase__label--clock">
                      <Clock className="h-4 w-4" />
                      <span>Dr. Anu Yadav — Weekly OPD Schedule</span>
                    </p>
                    <div className="doc-showcase__timings">
                      <div className="doc-showcase__timing-card">
                        <span className="doc-showcase__timing-icon" aria-hidden="true">
                          <Calendar className="h-5 w-5" />
                        </span>
                        <div className="doc-showcase__timing-text">
                          <span className="doc-showcase__timing-days">
                            Monday, Wednesday &amp; Friday
                          </span>
                          <span className="doc-showcase__timing-hrs tabular-nums">
                            3:00 PM – 7:00 PM
                          </span>
                        </div>
                      </div>

                      <div className="doc-showcase__timing-card">
                        <span className="doc-showcase__timing-icon" aria-hidden="true">
                          <Clock className="h-5 w-5" />
                        </span>
                        <div className="doc-showcase__timing-text">
                          <span className="doc-showcase__timing-days">
                            Tuesday, Thursday &amp; Saturday
                          </span>
                          <span className="doc-showcase__timing-hrs tabular-nums">
                            11:00 AM – 2:00 PM
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="doc-showcase__actions">
                    <a href="#callback-form" className="doc-showcase__btn doc-showcase__btn--primary">
                      <Calendar className="doc-showcase__btn-ico" />
                      <span>Book with Dr. Anu Yadav</span>
                      <span className="doc-showcase__btn-arrow" aria-hidden="true">
                        <ArrowRight />
                      </span>
                    </a>

                    <a
                      href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
                      data-config="whatsapp-link"
                      data-conversion="whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="doc-showcase__btn doc-showcase__btn--wa"
                    >
                      <MessageCircle className="doc-showcase__wa-ico" />
                      <span>WhatsApp us</span>
                    </a>

                    <a
                      href="tel:+917707070001"
                      data-config="phone-link"
                      data-conversion="call"
                      className="doc-showcase__btn doc-showcase__btn--call"
                    >
                      <Phone className="doc-showcase__call-ico" />
                      <span>
                        Call <span data-config="phone-display">+91 77070 70001</span>
                      </span>
                    </a>
                  </div>
                </div>

                <div className="doc-showcase__strip">
                  <div className="doc-showcase__strip-item">
                    <span className="doc-showcase__strip-icon" aria-hidden="true">
                      <GraduationCap />
                    </span>
                    <div className="doc-showcase__strip-text">
                      <strong>MBBS, MD Psychiatry</strong>
                      <span>9+ years of clinical experience</span>
                    </div>
                  </div>
                  <div className="doc-showcase__strip-item">
                    <span className="doc-showcase__strip-icon" aria-hidden="true">
                      <Building2 />
                    </span>
                    <div className="doc-showcase__strip-text">
                      <strong>25+ Years Legacy</strong>
                      <span>225-bed Delhi NCR hospital network</span>
                    </div>
                  </div>
                  <div className="doc-showcase__strip-item">
                    <span className="doc-showcase__strip-icon" aria-hidden="true">
                      <MapPin />
                    </span>
                    <div className="doc-showcase__strip-text">
                      <strong>JP Nagar 4th Phase</strong>
                      <span>Opposite Clarence Public School</span>
                    </div>
                  </div>
                  <div className="doc-showcase__strip-item">
                    <span className="doc-showcase__strip-icon" aria-hidden="true">
                      <ShieldCheck />
                    </span>
                    <div className="doc-showcase__strip-text">
                      <strong>Private &amp; Confidential</strong>
                      <span>₹1,000 · 20-minute consultation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
