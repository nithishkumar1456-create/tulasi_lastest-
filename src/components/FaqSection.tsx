import { FAQ, type FAQItemData } from '@/components/ui/faq-tabs';

const FAQ_CATEGORIES: Record<string, string> = {
  appointments: 'Appointments & Fees',
  'care-approach': 'Psychiatrist & Treatment',
  confidentiality: 'Privacy & First Visit',
  'child-online': 'Child & Online Care',
};

const FAQ_DATA: Record<string, FAQItemData[]> = {
  appointments: [
    {
      question: 'What is the consultation fee?',
      answer:
        'If you need to consult with Dr. Anu Yadav, it is ₹1,200 (₹1,000 introductory OPD slot) for a span of 20 minutes. Do confirm the charges before you book your slot.',
    },
    {
      question: 'What are the clinic OPD timings in JP Nagar?',
      answer:
        'Our JP Nagar 4th Phase clinic OPD runs Monday to Saturday from 10:00 AM to 5:00 PM. Both scheduled walk-ins and prior callback bookings are accommodated.',
    },
    {
      question: 'How do I book or reschedule an appointment?',
      answer:
        'You can submit the callback request form on this page, call +91 77070 70001, or message us directly on WhatsApp to confirm or reschedule your slot.',
    },
  ],
  'care-approach': [
    {
      question: 'Should I see a psychiatrist or a psychologist?',
      answer:
        'Seeing a psychiatrist or a psychologist depends on your concerns. At our psychiatric clinic, both psychiatrist and psychologist can work together to deal with your concerns. The only difference is that a psychiatrist is a medical doctor who diagnoses your mental health conditions and can prescribe medication, and a psychologist provides therapy and testing, but cannot prescribe medication.',
    },
    {
      question: 'Will I need medication?',
      answer:
        'Not in every case. It is only recommended in very moderate to severe cases where symptoms need to be controlled in an urgent manner.',
    },
    {
      question: 'How long does a typical consultation take?',
      answer:
        'Standard OPD consultations with Dr. Anu Yadav are 20 minutes focused on structured symptom review, clinical diagnosis, medication review, and follow-up planning.',
    },
  ],
  confidentiality: [
    {
      question: 'Is my consultation confidential?',
      answer:
        'Yes. When you visit Tulasi Healthcare, you are greeted with ethics and confidentiality. Every record is kept securely and nothing is shared with anybody who is not remotely related to this information. It can only be shared in cases where the law requires it.',
    },
    {
      question: 'What should I bring on the first visit?',
      answer:
        'It is necessary that you bring earlier prescriptions and reports. If you are consulting for a child, try to bring a short summary of their symptoms, their academic records, and any written record of their concerns from the school as well.',
    },
  ],
  'child-online': [
    {
      question: 'Can I bring my child?',
      answer:
        'Yes. It is considered essential that a child first visits for their own consultation in person for us to assess them.',
    },
    {
      question: 'Is online consultation available?',
      answer:
        'Yes. You can choose the online consultation option in the form and our team will connect with you further for gathering all the details.',
    },
  ],
};

export function FaqSection() {
  return (
    <FAQ
      id="faq-root"
      title="Frequently asked questions"
      subtitle="Questions Answered"
      categories={FAQ_CATEGORIES}
      faqData={FAQ_DATA}
    />
  );
}
