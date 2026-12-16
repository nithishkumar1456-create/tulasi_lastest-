import React from 'react';
import {
  CloudRain,
  Wind,
  Repeat,
  AlertCircle,
  Activity,
  Brain,
  Baby,
  HeartHandshake,
} from 'lucide-react';

const OPD_STEPS = [
  {
    num: '01',
    badge: 'Step 1',
    title: 'Book your slot',
    desc: 'You can connect with us through call, WhatsApp message or fill the form given below.',
  },
  {
    num: '02',
    badge: 'Step 2',
    title: 'Meet the expert',
    desc: 'Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.',
  },
  {
    num: '03',
    badge: 'Step 3',
    title: 'Build a care plan',
    desc: 'Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.',
  },
  {
    num: '04',
    badge: 'Step 4',
    title: 'Follow up',
    desc: 'Our team reviews progress with you and adjust the plan according to the progress and your goals.',
  },
];

const FACILITY_PHOTOS = [
  {
    id: 'opd-photo-1',
    label: 'Private consultation room',
    sublabel: 'Suite 101, JP Nagar',
    img: './assets/img/facility/consultation-room.jpg',
    objectPosition: 'object-[50%_60%]',
  },
  {
    id: 'opd-photo-2',
    label: 'Discreet clinic waiting area',
    sublabel: 'JP Nagar 4th Phase',
    img: './assets/img/facility/waiting-area.jpg',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'opd-photo-3',
    label: 'Family & caregiver lounge',
    sublabel: 'JP Nagar 4th Phase',
    img: './assets/img/facility/family-lounge.jpg',
    objectPosition: 'object-[50%_60%]',
  },
  {
    id: 'opd-photo-4',
    label: 'JP Nagar clinic entrance',
    sublabel: 'Opposite Clarence Public School',
    img: './assets/img/facility/clinic-entrance.jpg',
    objectPosition: 'object-[50%_55%]',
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
  return (
    <section id="conditions" className="go-services" aria-labelledby="outpatient-heading">
      <div className="container max-w-[1180px]">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#254694]">
            Outpatient Psychiatric Care
          </p>
          <h2
            id="outpatient-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#14357A] tracking-[-0.02em] leading-[1.15]"
          >
            Your OPD visit — what to expect?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Four structured consultation steps and a look inside our JP Nagar clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: 4 OPD Consultation Steps */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#16337A] mb-3">
              Consultation steps
            </p>
            <div className="flex flex-col gap-3.5">
              {OPD_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,45,107,0.04)]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] border border-[#D6E4FF] text-xs font-bold text-[#16337A] tabular-nums">
                      {step.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#16337A] text-white">
                          {step.badge}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#142D6B]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Facility Pictures with Labels */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#16337A] mb-3">
              Inside our Bangalore clinic
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACILITY_PHOTOS.map((photo) => (
                <figure
                  key={photo.id}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm flex flex-col"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-[#F1F5F9]">
                    <img
                      src={photo.img}
                      alt={photo.label}
                      loading="lazy"
                      style={{ width: '100%', height: '100%' }}
                      className={`!h-full !w-full object-cover block ${photo.objectPosition}`}
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 border-t border-[#E2E8F0] bg-white">
                    <p className="text-xs sm:text-sm font-bold text-[#142D6B]">
                      {photo.label}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {photo.sublabel}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Concerns We Treat — Clean 8-Box Light Grid */}
      <div className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16 mt-14 sm:mt-16">
        <div className="container max-w-[1180px]">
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
