import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SqueezeCarousel, type SqueezeSlide } from '@/components/ui/carousel-squeeze';

const GALLERY_ITEMS = [
  {
    id: 'consult-room',
    num: '01',
    tag: 'Consultation Room',
    title: 'Private Consultation Room.',
    desc: 'Calm, sound-insulated room for detailed psychiatric assessments, diagnosis, and confidential follow-up with Dr. Anu Yadav.',
    src: './src/assets/images/tulasi_consultation_suite_1797325090003.jpg',
  },
  {
    id: 'waiting-area',
    num: '02',
    tag: 'Waiting Area',
    title: 'Discreet Clinic Waiting Area.',
    desc: 'Quiet, private seating designed to protect comfort and confidentiality before your OPD slot.',
    src: './src/assets/images/jp_nagar_clinic_interior_1796811855443.jpg',
  },
  {
    id: 'entrance',
    num: '03',
    tag: 'Clinic Entrance',
    title: 'JP Nagar 4th Phase Entrance.',
    desc: 'Located at 166, 4th Cross Road, opposite Clarence Public School, Dollar Layout, Bengaluru 560078.',
    src: './src/assets/images/family_support_lounge_1796811852478.jpg',
  },
  {
    id: 'family-waiting',
    num: '04',
    tag: 'Patient Lounge',
    title: 'Family & Follow-Up Waiting Area.',
    desc: 'Welcoming space for accompanying parents, spouses, and family members during consultations.',
    src: './src/assets/images/calm_mind_sanctuary_1796811851537.jpg',
  },
  {
    id: 'online-opd',
    num: '05',
    tag: 'Video OPD',
    title: 'Confidential Online Video Consultations.',
    desc: 'Structured tele-psychiatry appointments for patients across Bangalore and Karnataka unable to visit in person.',
    src: './src/assets/images/online_video_consultation_1796811854352.jpg',
  },
  {
    id: 'family-care',
    num: '06',
    tag: 'Family Counselling',
    title: 'Family-Centred Care Sessions.',
    desc: 'Dedicated discussions supporting caregivers, adolescents, and long-term treatment alignment.',
    src: './src/assets/images/family_psychiatry_care_1797255094199.jpg',
  },
  {
    id: 'jp-nagar',
    num: '07',
    tag: 'Bengaluru Clinic',
    title: 'Accessible JP Nagar 4th Phase Location.',
    desc: 'Easy approach from Bannerghatta Road, Jayanagar, and BTM Layout with calm residential surroundings.',
    src: './src/assets/images/bangalore_landmark_1796970767461.jpg',
  },
];

export function ClinicGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx]);

  const slides: SqueezeSlide[] = useMemo(
    () =>
      GALLERY_ITEMS.map((item, idx) => ({
        id: item.id,
        title: item.title,
        description: item.desc,
        image: item.src,
        imageAlt: `${item.tag} — ${item.title}`,
        action: 'View full photo',
        onAction: () => setLightboxIdx(idx),
        overlay: (
          <span className="text-sm font-medium tracking-tight text-white">
            {item.num} · {item.tag}
          </span>
        ),
      })),
    []
  );

  const activePhoto = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section id="clinic-gallery" className="go-gallery" aria-labelledby="clinic-gallery-heading">
      <div className="container">
        <div className="cg-section">
          <div className="cg-head">
            <div className="cg-head__copy">
              <p className="go-eyebrow">JP Nagar 4th Phase OPD</p>
              <h2 id="clinic-gallery-heading" className="go-display-title">
                Inside our Bangalore clinic
              </h2>
              <p className="cg-head__lead">
                View our consultation room, waiting area, and entrance opposite Clarence Public
                School before your visit. Click any panel or arrow to browse.
              </p>
            </div>

            <div className="cg-head__meta">
              <span className="cg-head__location">
                <MapPin className="h-4 w-4 text-[#1C3C8C]" />
                Opposite Clarence Public School, JP Nagar
              </span>
              <span className="cg-head__hint">Click any slat to expand</span>
            </div>
          </div>

          <SqueezeCarousel
            slides={slides}
            label="Inside our Bangalore clinic gallery"
            height="clamp(180px, 28cqi, 320px)"
            gap={16}
            slatGap={8}
            slatWidth={8}
            radius={6}
            duration={1000}
            hoverGrow={true}
            autoplay={true}
            interval={6000}
            controls={true}
            accent="#1C3C8C"
            accentForeground="#FFFFFF"
          />
        </div>
      </div>

      {activePhoto &&
        createPortal(
          <div
            className="cg-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIdx(null)}
          >
            <div className="cg-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
              <div className="cg-lightbox__bar">
                <div className="cg-lightbox__bar-meta">
                  <span className="cg-lightbox__counter">
                    {activePhoto.num} / 0{GALLERY_ITEMS.length}
                  </span>
                  <span className="cg-lightbox__tag">{activePhoto.tag}</span>
                </div>
                <button
                  type="button"
                  className="cg-lightbox__close"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo popup"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="cg-lightbox__stage">
                <button
                  type="button"
                  className="cg-lightbox__nav cg-lightbox__nav--prev"
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <figure className="cg-lightbox__figure">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    className="cg-lightbox__img"
                  />
                </figure>

                <button
                  type="button"
                  className="cg-lightbox__nav cg-lightbox__nav--next"
                  onClick={() =>
                    setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length))
                  }
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="cg-lightbox__bottom">
                <div className="cg-lightbox__caption">
                  <h3 className="cg-lightbox__title">{activePhoto.title}</h3>
                  <p className="cg-lightbox__desc">{activePhoto.desc}</p>
                </div>

                <div className="cg-lightbox__thumbs" role="group" aria-label="Gallery thumbnails">
                  {GALLERY_ITEMS.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      className={`cg-lightbox__thumb${idx === lightboxIdx ? ' is-active' : ''}`}
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`View ${thumb.title}`}
                    >
                      <img src={thumb.src} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
