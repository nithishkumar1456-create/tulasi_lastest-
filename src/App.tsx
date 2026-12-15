import React, { useEffect } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { TopNav } from './components/TopNav';
import { CoverBleedHero } from './components/CoverBleedHero';
import { DoctorAndOpdSection } from './components/ui/scroll-triggered-video-hero';
import { OutpatientAndConcerns } from './components/OutpatientAndConcerns';
import { WhenHelpSection } from './components/WhenHelpSection';
import {
  ComparisonSection,
  RecognitionSection,
} from './components/ComparisonRecognitionLocation';
import { ClinicGallery } from './components/ClinicGallery';
import { FaqSection } from './components/FaqSection';
import { SiteFooter } from './components/SiteFooter';
import { FloatingSideActions } from './components/FloatingSideActions';

export function App() {
  // Load preserved /js/main.js after React mounts all target IDs (#topbar, #doctor-heading, #leadFormElement, #sticky-bar)
  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-tulasi-main="true"]');
    if (existing) {
      existing.remove();
    }
    const script = document.createElement('script');
    script.src = './js/main.js';
    script.async = false;
    script.dataset.tulasiMain = 'true';
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <TopNav />

      <main id="main-content">
        <CoverBleedHero />
        <DoctorAndOpdSection />
        <OutpatientAndConcerns />
        <WhenHelpSection />
        <ComparisonSection />
        <ClinicGallery />
        <RecognitionSection />
        <FaqSection />

        {/* Closing Royal-Navy CTA Band */}
        <section
          className="cta-final bg-[#16337A] !text-white"
          style={{ backgroundColor: '#16337A', color: '#FFFFFF' }}
          aria-labelledby="closing-cta-heading"
        >
          <div className="container cta-final__inner">
            <div className="cta-final__copy">
              <div className="cta-final__heading-group">
                <p
                  className="go-eyebrow go-eyebrow--light !text-[#C7DCFF]"
                  style={{ color: '#C7DCFF', margin: 0 }}
                >
                  JP Nagar OPD &amp; Online
                </p>
                <h2
                  id="closing-cta-heading"
                  className="go-display-title cta-final__title !text-white"
                  style={{ color: '#FFFFFF', margin: 0 }}
                >
                  Connect with a psychiatrist in JP Nagar
                </h2>
                <p
                  className="cta-final__text !text-[#E6EEF9]"
                  style={{ color: '#E6EEF9', margin: 0 }}
                >
                  Clinic OPD, Monday to Saturday, 10 am to 5 pm. Online consultations also available.
                </p>
              </div>
              <div className="cta-final__actions">
                <a
                  href="#callback-form"
                  className="btn bg-white !text-[#142D6B] hover:bg-[#E6EEF9]"
                  style={{ backgroundColor: '#FFFFFF', color: '#142D6B' }}
                >
                  <span>Request appointment</span>
                </a>
                <a
                  href="tel:+917707070001"
                  data-config="phone-link"
                  data-conversion="call"
                  className="btn border border-white/40 bg-white/15 !text-white hover:bg-white/25"
                  style={{
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(255, 255, 255, 0.14)',
                    borderColor: 'rgba(255, 255, 255, 0.45)',
                  }}
                >
                  <Phone className="h-4 w-4" style={{ color: '#FFFFFF' }} />
                  <span style={{ color: '#FFFFFF' }}>
                    Call <span data-config="phone-display">+91 77070 70001</span>
                  </span>
                </a>
                <a
                  href="https://wa.me/918800000255?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."
                  data-config="whatsapp-link"
                  data-conversion="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-[#16845B] !text-white hover:bg-[#126B4A]"
                  style={{ backgroundColor: '#16845B', color: '#FFFFFF' }}
                >
                  <MessageCircle className="h-4 w-4" style={{ color: '#FFFFFF' }} />
                  <span style={{ color: '#FFFFFF' }}>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingSideActions />

      {/* Mobile Sticky Bottom Bar (< 768px) */}
      <div id="sticky-bar" className="sticky-bar" role="region" aria-label="Quick contact actions">
        <a
          href="tel:+917707070001"
          data-config="phone-link"
          data-conversion="call"
          className="btn btn--primary"
        >
          <Phone className="h-4 w-4" />
          <span>Call</span>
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
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

export default App;
