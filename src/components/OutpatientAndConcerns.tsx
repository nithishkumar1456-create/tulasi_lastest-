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

export interface OpdListItem {
  id: string;
  num: string;
  badge: string;
  tag: string;
  title: string;
  desc: string;
  fullCaption: string;
  img: string;
  location: string;
  badgeColor: string;
  numColor: string;
  hoverBorder: string;
  activeBorder: string;
  activeBg: string;
  accentDot: string;
}

const OPD_EIGHT_ITEMS: OpdListItem[] = [
  {
    id: 'opd-step-1',
    num: '01',
    badge: 'Step 1',
    tag: 'Consultation Step',
    title: 'Book your slot',
    desc: 'You can connect with us through call, WhatsApp message or fill the form given below.',
    fullCaption: 'Step 1 — Book your slot: You can connect with us through call, WhatsApp message or fill the form given below.',
    img: './src/assets/images/jp_nagar_clinic_interior_1796811855443.jpg',
    location: 'JP Nagar & Online',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-step-2',
    num: '02',
    badge: 'Step 2',
    tag: 'Consultation Step',
    title: 'Meet the expert',
    desc: 'Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.',
    fullCaption: 'Step 2 — Meet the expert: Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.',
    img: './src/assets/images/clinic_consultation_room_1796811850845.jpg',
    location: 'JP Nagar Clinic',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-step-3',
    num: '03',
    badge: 'Step 3',
    tag: 'Consultation Step',
    title: 'Build a care plan',
    desc: 'Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.',
    fullCaption: 'Step 3 — Build a care plan: Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.',
    img: './src/assets/images/tulasi_consultation_suite_1797325090003.jpg',
    location: 'Personalised Care',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-step-4',
    num: '04',
    badge: 'Step 4',
    tag: 'Consultation Step',
    title: 'Follow up',
    desc: 'Our team reviews progress with you and adjust the plan according to the progress and your goals.',
    fullCaption: 'Step 4 — Follow up: Our team reviews progress with you and adjust the plan according to the progress and your goals.',
    img: './src/assets/images/family_support_lounge_1796811852478.jpg',
    location: 'Clinic or Online',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-photo-1',
    num: '05',
    badge: 'Facility',
    tag: 'Consultation Room',
    title: 'Private consultation room',
    desc: 'Sound-insulated room ensuring confidential, unhurried consultations.',
    fullCaption: 'Private Consultation Room: Calm, sound-insulated room for psychiatric assessments, diagnosis, and confidential follow-up.',
    img: './assets/img/facility/consultation-room.jpg',
    location: 'Suite 101, JP Nagar',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-photo-2',
    num: '06',
    badge: 'Facility',
    tag: 'Waiting Lounge',
    title: 'Discreet clinic waiting area',
    desc: 'Quiet, private seating protecting comfort and confidentiality.',
    fullCaption: 'Discreet Waiting Area: Quiet, private seating designed to protect comfort and confidentiality before your appointment.',
    img: './assets/img/facility/waiting-area.jpg',
    location: 'JP Nagar 4th Phase',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-photo-3',
    num: '07',
    badge: 'Facility',
    tag: 'Patient Lounge',
    title: 'Family & caregiver lounge',
    desc: 'Welcoming space for accompanying parents, spouses, and family.',
    fullCaption: 'Family & Caregiver Lounge: Welcoming space for accompanying parents, spouses, and family members during consultations.',
    img: './assets/img/facility/family-lounge.jpg',
    location: 'JP Nagar 4th Phase',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
  },
  {
    id: 'opd-photo-4',
    num: '08',
    badge: 'Facility',
    tag: 'Clinic Access',
    title: 'JP Nagar clinic entrance',
    desc: 'Opposite Clarence Public School, Dollar Layout, Bengaluru.',
    fullCaption: 'Clinic Entrance: Accessible location at 166, 4th Cross Road, opposite Clarence Public School, Dollar Layout, Bengaluru 560078.',
    img: './assets/img/facility/clinic-entrance.jpg',
    location: 'Opposite Clarence Public School',
    badgeColor: 'bg-[#16337A] text-white',
    numColor: 'bg-blue-100/90 text-[#16337A] border-blue-200',
    hoverBorder: 'hover:border-[#16337A]/50 hover:bg-blue-50/40',
    activeBorder: 'border-[#16337A]',
    activeBg: 'bg-[#F0F5FD]',
    accentDot: 'text-[#16337A]',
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
  const [hoveredListIdx, setHoveredListIdx] = useState<number | null>(null);

  const activeItem = OPD_EIGHT_ITEMS[activeIdx] || OPD_EIGHT_ITEMS[0];

  return (
    <section id="conditions" className="go-services" aria-labelledby="outpatient-heading">
      <div className="container">
        <div className="go-services__head mb-6 sm:mb-8">
          <p className="go-eyebrow">Outpatient Psychiatric Care</p>
          <h2 id="outpatient-heading" className="go-display-title">
            Your OPD visit- what to expect? &amp; Inside our Bangalore clinic
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569]">
            Follow our 4 structured consultation steps and explore our clinic facilities in JP Nagar. Click any item in the list to view its photo and details on the right.
          </p>
        </div>

        {/* Unified 8-Item List + Section-Fitted Preview on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Exactly 8 Compact Items in One Section with Color Design and Blur-Other Hover */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#16337A]">
                OPD Steps &amp; Facility Guide (8)
              </span>
              <span className="text-xs text-[#64748B]">Hover to focus · Click to view photo</span>
            </div>

            <div
              className="flex flex-col gap-2"
              role="tablist"
              aria-label="OPD Consultation Steps and Clinic Photos"
              onMouseLeave={() => setHoveredListIdx(null)}
            >
              {OPD_EIGHT_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isHovered = hoveredListIdx === idx;
                const isOther = hoveredListIdx !== null && hoveredListIdx !== idx;

                return (
                  <React.Fragment key={item.id}>
                    {idx === 4 && (
                      <div className="my-1.5 border-t border-[#DDE4F0]" aria-hidden="true" />
                    )}
                    <button
                      type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setHoveredListIdx(idx)}
                    onFocus={() => setHoveredListIdx(idx)}
                    onBlur={() => setHoveredListIdx(null)}
                    className={`group relative flex items-center gap-3 rounded-xl border p-2 sm:py-2.5 sm:px-3 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? `${item.activeBorder} ${item.activeBg} shadow-xs ring-2 ring-current/25`
                        : `border-[#E2E8F0] bg-white ${item.hoverBorder}`
                    } ${
                      isHovered
                        ? 'scale-[1.02] opacity-100 filter-none shadow-md z-10'
                        : isOther
                        ? 'scale-[0.98] opacity-40 blur-[2.5px] filter'
                        : 'scale-100 opacity-100 filter-none'
                    }`}
                  >
                    {/* Colored Number Badge */}
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums border transition-colors ${
                        isActive
                          ? `${item.badgeColor} border-transparent shadow-xs`
                          : `${item.numColor} group-hover:border-current`
                      }`}
                    >
                      {item.num}
                    </span>

                    {/* Middle Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${item.badgeColor}`}
                        >
                          {item.badge}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#142D6B] truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#64748B] leading-snug mt-0.5">
                        {item.desc}
                      </p>
                    </div>

                    {/* Action Arrow with Matching Accent */}
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? `${item.badgeColor} text-white`
                          : 'border border-[#CBD5E1] bg-[#F6F8FC] text-[#142D6B] group-hover:bg-[#16337A] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </React.Fragment>
              );
              })}
            </div>
          </div>

          {/* Right Column: Photo & Details Fitted Within Section */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start w-full">
            <div className="rounded-2xl border border-[#D8E1EE] bg-white shadow-sm overflow-hidden flex flex-col">
              {/* Photo Fitted within section */}
              <div
                className={`relative overflow-hidden bg-[#0A1633] transition-all duration-300 ${
                  activeIdx >= 4
                    ? 'aspect-[3/4] max-h-[480px] w-full'
                    : 'aspect-[4/3] w-full'
                }`}
              >
                <img
                  key={activeItem.img}
                  src={activeItem.img}
                  alt={activeItem.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%' }}
                  className={`!h-full !w-full object-cover block ${
                    activeItem.id === 'opd-photo-1' ? 'object-top' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                <span
                  className={`absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 text-xs font-bold shadow-sm ${activeItem.badgeColor}`}
                >
                  {activeItem.num} · {activeItem.badge}
                </span>
              </div>

              {/* Caption Card */}
              <div className="p-4 sm:p-5 flex flex-col gap-1.5 bg-white border-t border-[#E2E8F0]">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${activeItem.accentDot}`}>
                    {activeItem.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#52607A]">
                    <MapPin className="h-3.5 w-3.5 text-[#16337A]" />
                    {activeItem.location}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#142D6B]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {activeItem.fullCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Concerns We Treat — Clean 8-Box Light Grid */}
      <div className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16 mt-14 sm:mt-16">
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

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONCERNS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.code}
                  className="concerns-grid__card flex flex-col gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,45,107,0.04)] transition hover:border-[#142D6B]/30 hover:shadow-md"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#142D6B]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="concerns-grid__title text-[#142D6B]">
                    {item.title}
                  </h3>
                  <p className="concerns-grid__desc text-[#475569]">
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
