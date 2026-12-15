import React from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';

const OPD_STEPS = [
  {
    num: '01',
    step: 'Step 1',
    title: 'Book your slot',
    desc: 'You can connect with us through call, WhatsApp message or fill the form given below.',
    foot: 'Takes 30 seconds',
  },
  {
    num: '02',
    step: 'Step 2',
    title: 'Meet the expert',
    desc: 'Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.',
    foot: 'Private, confidential setting',
  },
  {
    num: '03',
    step: 'Step 3',
    title: 'Build a care plan',
    desc: 'Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.',
    foot: 'Therapy, medication, or both',
  },
  {
    num: '04',
    step: 'Step 4',
    title: 'Follow up',
    desc: 'Our team reviews progress with you and adjusts the plan according to the progress and your goals.',
    foot: 'Clinic or online follow-ups',
  },
];

export function OpdStepsAndBooking() {
  return (
    <>
      {/* Section 5: 4-Step OPD Visit Grid */}
      <section
        id="opd-steps-root"
        className="go-eval go-eval--stack"
        aria-labelledby="opd-steps-heading"
      >
        <div className="container go-eval-normal">
          <div className="go-eval-stack__head">
            <div className="go-eval-stack__title-col">
              <p className="go-eyebrow go-eyebrow--light">First Consultation Walkthrough</p>
              <h2 id="opd-steps-heading" className="go-display-title go-display-title--light">
                Your OPD visit — what to expect?
              </h2>
              <p className="go-eval__lead">
                Every visit at Tulasi Healthcare JP Nagar is designed around privacy, clear
                assessment, and a personalised roadmap you feel comfortable with.
              </p>
            </div>

            <div className="go-eval-stack__summary">
              <div className="go-eval__fee-strip">
                <span className="go-eval__fee-label">20-Minute Consultation</span>
                <strong className="tabular-nums">
                  ₹<span data-config="fee">1,000</span> · Clinic or Online
                </strong>
                <span className="go-eval__fee-sub">
                  Monday to Saturday, 10:00 am to 5:00 pm · JP Nagar
                </span>
              </div>
              <a
                href="#callback-form"
                className="btn btn--secondary go-eval-stack__cta"
              >
                <span>Request an OPD appointment</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <ol className="go-eval-cards">
            {OPD_STEPS.map((item) => (
              <li key={item.num} className="go-eval-card">
                <div className="go-eval-card__top">
                  <span className="go-eval-card__num">{item.num}</span>
                  <span className="go-eval-card__step">{item.step}</span>
                  <span className="go-eval-card__arrow" aria-hidden="true">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="go-eval-card__body">
                  <h3 className="go-eval-card__title">{item.title}</h3>
                  <p className="go-eval-card__desc">{item.desc}</p>
                </div>
                <div className="go-eval-card__foot">{item.foot}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 6: Request an OPD Appointment */}
      <section
        id="callback-form"
        className="go-booking"
        aria-labelledby="booking-section-heading"
      >
        <div className="container">
          <div className="go-booking__layout" id="book">
            <div className="go-booking__copy">
              <div className="go-booking__intro">
                <p className="go-eyebrow">OPD Appointment Desk</p>
                <h2 id="booking-section-heading" className="go-display-title">
                  Request an OPD appointment
                </h2>
                <p className="go-booking__lead">
                  Takes 30 seconds. Our team will call you to confirm a slot with Dr. Anu Yadav at
                  our JP Nagar clinic or online.
                </p>
              </div>

              <ul className="go-booking__points">
                <li>
                  <span className="go-booking__check" aria-hidden="true">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="go-booking__point-text">
                    <span className="go-booking__point-label">OPD Hours</span>
                    <span>Monday to Saturday, 10:00 am to 5:00 pm</span>
                  </span>
                </li>
                <li>
                  <span className="go-booking__check" aria-hidden="true">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="go-booking__point-text">
                    <span className="go-booking__point-label">Consultation Fee</span>
                    <span>₹1,000 for a 20-minute consultation</span>
                  </span>
                </li>
                <li>
                  <span className="go-booking__check" aria-hidden="true">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="go-booking__point-text">
                    <span className="go-booking__point-label">Confidentiality</span>
                    <span>Private, confidential consultations — clinic or online</span>
                  </span>
                </li>
                <li>
                  <span className="go-booking__check" aria-hidden="true">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="go-booking__point-text">
                    <span className="go-booking__point-label">All Age Groups</span>
                    <span>Book for yourself, your child, or another family member</span>
                  </span>
                </li>
              </ul>

              <div className="go-booking__direct-box">
                <p className="go-booking__direct-label">
                  Part of Tulasi Healthcare — 25+ years of psychiatric care, 225-bed hospitals in
                  Delhi NCR.
                </p>
                <div className="go-booking__direct">
                  <a
                    href="tel:+917707070001"
                    data-config="phone-link"
                    data-conversion="call"
                    className="btn btn--primary"
                  >
                    <Phone className="h-4 w-4" />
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
                    className="btn btn--secondary"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16845B]" />
                    <span>WhatsApp us</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="go-form-panel form-card">
              <div className="go-form-panel__head">
                <h3 className="form-card__title">Request an OPD appointment</h3>
                <p className="form-card__subtitle">
                  Takes 30 seconds. Our team will call you to confirm a slot.
                </p>
              </div>

              <div
                id="form-success-state"
                className="form-status form-status--success"
                role="status"
                aria-live="polite"
                tabIndex={-1}
              >
                <h4 className="form-status__title">✓ Thank you!</h4>
                <p className="form-status__text">
                  Your appointment request has been received. Our team will contact you to confirm
                  your OPD appointment.
                </p>
                <div className="form-status__actions">
                  <a
                    href="tel:+917707070001"
                    data-config="phone-link"
                    data-conversion="call"
                    className="btn btn--secondary"
                  >
                    Call <span data-config="phone-display">+91 77070 70001</span>
                  </a>
                </div>
              </div>

              <div
                id="form-error-banner"
                className="form-status form-status--error mb-3"
                role="alert"
              >
                <h4 className="form-status__title">Unable to send right now</h4>
                <p className="form-status__text">
                  Please call us directly at{' '}
                  <a href="tel:+917707070001" data-config="phone-link" data-conversion="call">
                    <span data-config="phone-display">+91 77070 70001</span>
                  </a>{' '}
                  for immediate scheduling.
                </p>
              </div>

              <form id="leadFormElement" className="form-card__form" noValidate>
                <input
                  type="hidden"
                  name="page"
                  value="tulasi-Bangalore-General-Psychiatry-OPD"
                />
                <input type="hidden" name="gclid" value="" />
                <input type="hidden" name="utm_source" value="" />
                <input type="hidden" name="utm_medium" value="" />
                <input type="hidden" name="utm_campaign" value="" />
                <input type="hidden" name="utm_term" value="" />
                <input type="hidden" name="landing_url" value="" />

                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="lead-company">Leave this empty</label>
                  <input id="lead-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="go-form-row">
                  <div className="form-field">
                    <label className="form-field__label" htmlFor="lead-name">
                      Full name
                    </label>
                    <input
                      id="lead-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      className="form-field__input"
                      aria-describedby="lead-name-error"
                      required
                    />
                    <span id="lead-name-error" className="form-field__error" aria-live="polite" />
                  </div>

                  <div className="form-field">
                    <label className="form-field__label" htmlFor="lead-phone">
                      Mobile number
                    </label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      className="form-field__input"
                      aria-describedby="lead-phone-error"
                      required
                    />
                    <span id="lead-phone-error" className="form-field__error" aria-live="polite" />
                  </div>
                </div>

                <div className="go-form-row">
                  <div className="form-field">
                    <label className="form-field__label" htmlFor="lead-for">
                      Appointment for
                    </label>
                    <select id="lead-for" name="for" className="form-field__input form-select">
                      <option value="Myself">Myself</option>
                      <option value="My child">My child</option>
                      <option value="Another family member">Another family member</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-field__label" htmlFor="lead-visit">
                      Visit type
                    </label>
                    <select id="lead-visit" name="visit" className="form-field__input form-select">
                      <option value="Clinic visit, JP Nagar">Clinic visit, JP Nagar</option>
                      <option value="Online consultation">Online consultation</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-consent">
                    <input
                      id="lead-consent"
                      type="checkbox"
                      defaultChecked
                      className="form-consent__checkbox"
                      aria-describedby="lead-consent-error"
                    />
                    <span>
                      I agree to receive a confidential call or WhatsApp message from Tulasi
                      Healthcare strictly regarding this appointment.{' '}
                      <a
                        href="https://www.tulasihealthcare.com/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[#1C3C8C]"
                      >
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                  <span id="lead-consent-error" className="form-field__error" aria-live="polite" />
                </div>

                <button
                  id="lead-submit"
                  type="submit"
                  className="btn btn--primary form-card__submit"
                >
                  <span className="btn__label">Request a call back</span>
                </button>

                <p className="form-card__note">
                  Private, confidential consultations · Replies within clinic hours
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
