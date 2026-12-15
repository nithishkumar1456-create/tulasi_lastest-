import React, { useState } from 'react';
import {
  ArrowRight,
  CloudRain,
  Wind,
  Repeat,
  AlertCircle,
  Activity,
  Brain,
  Baby,
  HeartHandshake,
} from 'lucide-react';

const CARE_SERVICES = [
  {
    id: 'in-clinic',
    eyebrow: '01 · JP NAGAR OPD',
    title: 'Private in-clinic care',
    subtitle: 'Monday to Saturday, 10:00 am to 5:00 pm at JP Nagar, opposite Clarence Public School',
    thumb: './assets/img/care-consultation.webp',
    stageImg: './assets/img/care-consultation.webp',
    caption:
      'Private In-Clinic OPD — Detailed assessment, diagnosis, medication review, and follow-up in a private, confidential JP Nagar consultation room.',
  },
  {
    id: 'assessment',
    eyebrow: '02 · DIAGNOSTIC ROADMAP',
    title: 'Assessment, therapy & medication',
    subtitle: 'Basic progress plan leading to therapy, medication, or a mixture of both',
    thumb: './src/assets/images/clinic_consultation_room_1796811850845.jpg',
    stageImg: './src/assets/images/clinic_consultation_room_1796811850845.jpg',
    caption:
      'Each care plan that we look into starts with a basic progress plan — assessment leading to therapy, medication, or a mixture of both.',
  },
  {
    id: 'online',
    eyebrow: '03 · FLEXIBLE FORMATS',
    title: 'Clinic or online consultations',
    subtitle: 'Choose what suits your schedule — ₹1,000 for a 20-minute consultation',
    thumb: './src/assets/images/online_video_consultation_1796811854352.jpg',
    stageImg: './src/assets/images/online_video_consultation_1796811854352.jpg',
    caption:
      'Online Consultations Available — Choose the online consultation option in the booking form and our team will connect with you to schedule.',
  },
  {
    id: 'family',
    eyebrow: '04 · FAMILY & YOUTH CARE',
    title: 'All age groups & family concerns',
    subtitle: 'Adults, children, adolescents, pregnancy & postpartum mental health care',
    thumb: './src/assets/images/family_psychiatry_care_1797255094199.jpg',
    stageImg: './src/assets/images/family_psychiatry_care_1797255094199.jpg',
    caption:
      'Comprehensive Family Psychiatry — Dr. Anu Yadav evaluates adults, children, adolescents (ADHD, autism, learning & exam stress), and perinatal concerns.',
  },
];

const CONCERNS = [
  {
    code: '01',
    dept: 'Anxiety & Burnout',
    title: 'Anxiety and stress',
    pathway: 'Assessment + Therapy / Medication Plan',
    desc: 'Consulting a psychiatric doctor for anxiety and stress can include concerns from symptoms like persistent worry, restless behaviour, stress from work and burnout from different life situations.',
    bg: 'linear-gradient(155deg, #244AA8 0%, #132A6B 100%)',
    Icon: Wind,
  },
  {
    code: '02',
    dept: 'Mood & Emotional Health',
    title: 'Depression',
    pathway: 'Detailed Evaluation + Personalised Care',
    desc: 'Most people search for a psychiatrist near me to find a reason for their low mood and loss of interest in life. This can indicate depression and other related comorbid conditions. It can also cause changes in their sleep and appetite.',
    bg: 'linear-gradient(155deg, #1E3F94 0%, #10245C 100%)',
    Icon: CloudRain,
  },
  {
    code: '03',
    dept: 'Obsessive-Compulsive Care',
    title: 'OCD',
    pathway: 'Structured ERP + Medical Guidance',
    desc: 'If you are experiencing repetitive behaviours and unwanted thoughts, consulting with a top psychiatrist in Bangalore can help. OCD can render your daily life very difficult to manage.',
    bg: 'linear-gradient(155deg, #1A3A8A 0%, #0E2154 100%)',
    Icon: Repeat,
  },
  {
    code: '04',
    dept: 'Panic & Fear Disorders',
    title: 'Panic and phobias',
    pathway: 'Exposure Therapy + Psychiatric Support',
    desc: 'Due to sudden shifts in life, people can experience panic and fear which can turn into phobia as well. People avoid certain situations and spaces when they experience phobias.',
    bg: 'linear-gradient(155deg, #2851B5 0%, #152E72 100%)',
    Icon: AlertCircle,
  },
  {
    code: '05',
    dept: 'Mood Stabilisation',
    title: 'Bipolar and mood disorder',
    pathway: 'Long-Term Stabilisation & Follow-Up',
    desc: 'It can be described as a sudden and marked shift in mood. This affects their energy and activity levels to a point that it is very specific and markedly differentiable.',
    bg: 'linear-gradient(155deg, #1F449E 0%, #11265E 100%)',
    Icon: Activity,
  },
  {
    code: '06',
    dept: 'Psychotic Disorders',
    title: 'Psychosis and schizophrenia',
    pathway: 'Specialist Diagnosis + Continuity Care',
    desc: 'When a person experiences unusual thoughts and beliefs, experiences perceptions which don’t exist like hearing voices, and confused thinking — it can indicate psychosis and schizophrenia. Connecting with psychiatrist doctors can help you understand the situation correctly.',
    bg: 'linear-gradient(155deg, #183680 0%, #0D1E4D 100%)',
    Icon: Brain,
  },
  {
    code: '07',
    dept: 'Youth Psychiatry OPD',
    title: 'Child and adolescent',
    pathway: 'In-Person Assessment + Family Guidance',
    desc: 'Child and adolescent issues include ADHD, autism, behaviour, learning, and exam related problems. To resolve these, you can consult our specialist child psychiatrist in JP Nagar.',
    bg: 'linear-gradient(155deg, #254DA8 0%, #142C6E 100%)',
    Icon: Baby,
  },
  {
    code: '08',
    dept: 'Perinatal Mental Health',
    title: 'Pregnancy and after birth',
    pathway: 'Postpartum & Antenatal Support',
    desc: 'We deal with conditions like postpartum depression, anxiety and depression during pregnancy and other concerns related to it.',
    bg: 'linear-gradient(155deg, #1D4096 0%, #10255E 100%)',
    Icon: HeartHandshake,
  },
];

export function OutpatientAndConcerns() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const activeService = CARE_SERVICES[activeServiceIdx];

  return (
    <section id="conditions" className="go-services" aria-labelledby="outpatient-heading">
      <div className="container">
        <div className="go-services__head">
          <p className="go-eyebrow">Outpatient Psychiatric Care</p>
          <h2 id="outpatient-heading" className="go-display-title">
            Private, structured psychiatry care — in clinic or online
          </h2>
        </div>

        <div className="go-services__layout">
          <div className="go-services__copy">
            <div
              id="care-service-list"
              className="go-service-cards service-reveal-list flex flex-col gap-3.5"
              role="tablist"
              aria-label="Outpatient care modes"
            >
              {CARE_SERVICES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`service-reveal-card relative flex min-h-[124px] w-full items-end justify-between gap-4 overflow-hidden rounded-[20px] p-5 text-left transition-all duration-300 cursor-pointer ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <img
                      src={svc.thumb}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="service-reveal-card__scrim absolute inset-0" aria-hidden="true" />
                    <div className="service-reveal-card__content relative z-10 min-w-0 flex-1">
                      <p className="service-reveal-card__subtitle">{svc.eyebrow}</p>
                      <h3 className="service-reveal-card__title">{svc.title}</h3>
                      <p className="service-reveal-card__desc">{svc.subtitle}</p>
                    </div>
                    <span
                      className="service-reveal-card__arrow relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-xs"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="go-services__visual">
            <div className="go-glow-box go-services__frame-card border border-[#D8E1EE] bg-white">
              <figure className="go-services__frame">
                <div className="go-services__img-wrap">
                  <img
                    src={activeService.stageImg}
                    alt={activeService.title}
                    loading="lazy"
                  />
                </div>
                <figcaption>{activeService.caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Concerns We Treat — Clean 8-Box Light Grid */}
      <div className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
        <div className="container">
          <div className="max-w-2xl">
            <p className="go-eyebrow">Concerns We Treat</p>
            <h2 className="go-display-title">
              Concerns we treat at our best psychiatrist Hospital in Bangalore
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Each care plan that we look into starts with a basic progress plan — assessment
              leading to therapy, medication, or a mixture of both.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
            {CONCERNS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.code}
                  className="flex flex-col gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-4 transition hover:border-[#142D6B]/30 hover:bg-white hover:shadow-sm sm:p-5"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#142D6B]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-[15px] font-semibold leading-snug text-[#142D6B] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                    {item.pathway}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
