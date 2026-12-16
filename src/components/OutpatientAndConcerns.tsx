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
  MapPin,
} from 'lucide-react';

const OPD_STEPS = [
  {
    id: 'opd-step-1',
    num: '01',
    badge: 'Step 1',
    title: 'Book your slot',
    desc: 'You can connect with us through call, WhatsApp message or fill the form given below.',
    facilityLabel: 'JP Nagar clinic entrance',
    location: 'Opposite Clarence Public School',
    caption: 'Step 1 — Book your slot: Visit us at 166, 4th Cross Road, opposite Clarence Public School, JP Nagar 4th Phase, or book an online slot.',
    img: './assets/img/facility/clinic-entrance.jpg',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'opd-step-2',
    num: '02',
    badge: 'Step 2',
    title: 'Meet the expert',
    desc: 'Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.',
    facilityLabel: 'Private consultation room',
    location: 'Suite 101, JP Nagar',
    caption: 'Step 2 — Meet the expert: Private, sound-insulated consultation room for detailed psychiatric assessment with Dr. Anu Yadav.',
    img: './assets/img/facility/consultation-room.jpg',
    objectPosition: 'object-[50%_60%]',
  },
  {
    id: 'opd-step-3',
    num: '03',
    badge: 'Step 3',
    title: 'Build a care plan',
    desc: 'Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.',
    facilityLabel: 'Discreet clinic waiting area',
    location: 'JP Nagar 4th Phase',
    caption: 'Step 3 — Build a care plan: Calm, private clinic environment where we discuss diagnosis and build your personalised treatment plan.',
    img: './assets/img/facility/waiting-area.jpg',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'opd-step-4',
    num: '04',
    badge: 'Step 4',
    title: 'Follow up',
    desc: 'Our team reviews progress with you and adjust the plan according to the progress and your goals.',
    facilityLabel: 'Family & caregiver lounge',
    location: 'JP Nagar 4th Phase',
    caption: 'Step 4 — Follow up: Welcoming lounge for follow-up reviews, family support, and ongoing care adjustments.',
    img: './assets/img/facility/family-lounge.jpg',
    objectPosition: 'object-[50%_60%]',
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
    desc: 'When a person experiences unusual thoughts and beliefs, experiences perceptions which don’t exist like hearing voices, and confused thinking- it can indicate psychosis and schizophrenia. Connecting with psychiatrist doctors can help you understand the situation correctly.',
    bg: 'linear-gradient(155deg, #183680 0%, #0D1E4D 100%)',
    Icon: Brain,
  },
  {
    code: '07',
    dept: 'Youth Psychiatry OPD',
    title: 'Child and adolescent',
    pathway: 'In-Person Assessment + Family Guidance',
    desc: 'Child and adolescent issues include ADHD, autism, behaviour, learning, and exam related problems. To resolve these, you can search for a child psychiatrist near me.',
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeStep = OPD_STEPS[activeIdx] || OPD_STEPS[0];

  return (
    <section id="conditions" className="go-services bg-[#F6F3EC]" aria-labelledby="outpatient-heading">
      <div className="container max-w-[1180px]">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#1C3C8C]">
            Outpatient Psychiatric Care
          </p>
          <h2
            id="outpatient-heading"
            className="mt-2 text-3xl sm:text-4xl font-semibold text-[#0F1B3D] tracking-[-0.02em] leading-[1.15]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Your OPD visit — what to expect?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#3E4A6B] leading-relaxed">
            Four structured consultation steps. Click any step to view the corresponding clinic space on the right.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: 4 Interactive OPD Steps */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1C3C8C]">
                OPD Consultation Steps (4)
              </span>
              <span className="text-xs text-[#4A5470]">Hover or click a step to view clinic photo</span>
            </div>

            <div
              className="flex flex-col gap-3"
              role="tablist"
              aria-label="OPD Consultation Steps"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {OPD_STEPS.map((step, idx) => {
                const isActive = idx === activeIdx;
                const isHovered = hoveredIdx === idx;
                const isOther = hoveredIdx !== null && hoveredIdx !== idx;

                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      setHoveredIdx(idx);
                    }}
                    onFocus={() => {
                      setActiveIdx(idx);
                      setHoveredIdx(idx);
                    }}
                    onBlur={() => setHoveredIdx(null)}
                    className={`group relative flex items-center gap-3.5 rounded-xl border p-3.5 sm:p-4 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#1C3C8C] bg-[#E8EEF9] shadow-xs ring-2 ring-[#1C3C8C]/20'
                        : 'border-[#E4E0D6] bg-white hover:border-[#1C3C8C]/50 hover:bg-[#E8EEF9]/40'
                    } ${
                      isHovered
                        ? 'scale-[1.01] opacity-100 shadow-md z-10'
                        : isOther
                        ? 'opacity-80'
                        : 'opacity-100'
                    }`}
                  >
                    {/* Number Badge */}
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums border transition-colors ${
                        isActive
                          ? 'bg-[#1C3C8C] text-white border-transparent shadow-xs'
                          : 'bg-[#E8EEF9] text-[#1C3C8C] border-[#C9D3EE] group-hover:border-[#1C3C8C]'
                      }`}
                    >
                      {step.num}
                    </span>

                    {/* Middle Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1C3C8C] text-white">
                          {step.badge}
                        </span>
                        <span className="text-sm sm:text-[15px] font-bold text-[#0F1B3D]">
                          {step.title}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-[#3E4A6B] leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </div>

                    {/* Right Arrow */}
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#1C3C8C] text-white'
                          : 'border border-[#E4E0D6] bg-[#F6F3EC] text-[#0F1B3D] group-hover:bg-[#1C3C8C] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Single Relevant Clinic Photo Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start w-full">
            <div className="rounded-2xl border border-[#E4E0D6] bg-white shadow-sm overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8EEF9]">
                <img
                  key={activeStep.img}
                  src={activeStep.img}
                  alt={activeStep.facilityLabel}
                  loading="lazy"
                  style={{ width: '100%', height: '100%' }}
                  className={`!h-full !w-full object-cover block ${activeStep.objectPosition}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                <span className="absolute top-3 left-3 rounded-md bg-[#1C3C8C] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  {activeStep.num} · {activeStep.badge}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col gap-1.5 bg-white border-t border-[#E4E0D6]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1C3C8C]">
                    Inside our Bangalore clinic
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#4A5470]">
                    <MapPin className="h-3.5 w-3.5 text-[#1C3C8C]" />
                    {activeStep.location}
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-semibold text-[#0F1B3D]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {activeStep.facilityLabel}
                </h3>
                <p className="text-xs sm:text-sm text-[#3E4A6B] leading-relaxed">
                  {activeStep.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Concerns We Treat — Clean 8-Box Ice-Blue Grid */}
      <div className="border-t border-[#E4E0D6] bg-[#E8EEF9] py-14 sm:py-16 mt-14 sm:mt-16">
        <div className="container max-w-[1180px]">
          <div className="max-w-2xl">
            <p className="go-eyebrow">Concerns We Treat</p>
            <h2 className="go-display-title">
              Concerns we treat at our best psychiatrist Hospital in Bangalore
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3E4A6B]">
              Each care plan that we look into starts with a basic progress plan — assessment
              leading to therapy, medication, or a mixture of both.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONCERNS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.code}
                  className="concerns-grid__card flex flex-col gap-2.5 rounded-2xl border border-[#DCE4F5] bg-white p-5 shadow-[0_2px_12px_rgba(15,27,61,0.04)] transition hover:border-[#1C3C8C]/35 hover:shadow-md"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE4F5] bg-[#E8EEF9] text-[#1C3C8C]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="concerns-grid__title text-[#0F1B3D]">
                    {item.title}
                  </h3>
                  <p className="concerns-grid__desc text-[#3E4A6B]">
                    {item.desc}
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
