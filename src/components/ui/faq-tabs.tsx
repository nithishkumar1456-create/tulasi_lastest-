import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FAQItemData {
  question: string;
  answer: string;
}

export interface FAQProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  categories: Record<string, string>;
  faqData: Record<string, FAQItemData[]>;
  headingId?: string;
}

export const FAQ: React.FC<FAQProps> = ({
  title = 'FAQs',
  subtitle = 'Frequently Asked Questions',
  categories,
  faqData,
  headingId = 'faq-section-heading',
  className,
  ...props
}) => {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryKeys[0] ?? '');

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'faq-tabs-section relative overflow-hidden border-t border-b border-[#D8E1EE] bg-white px-4 py-14 sm:py-20 text-[#16213E]',
        className
      )}
      {...props}
    >
      <div className="container mx-auto">
        <FAQHeader title={title} subtitle={subtitle} headingId={headingId} />
        <FAQTabs
          categories={categories}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
        />
        <FAQList faqData={faqData} selected={selectedCategory} />
      </div>
    </section>
  );
};

interface FAQHeaderProps {
  title: string;
  subtitle: string;
  headingId: string;
}

const FAQHeader: React.FC<FAQHeaderProps> = ({ title, subtitle, headingId }) => (
  <div className="relative z-10 flex flex-col items-center justify-center text-center">
    <p className="faq-tabs__eyebrow mb-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1C3C8C]">
      {subtitle}
    </p>
    <h2
      id={headingId}
      className="faq-tabs__title mb-7 text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.025em] leading-[1.18] text-[#142D6B] text-balance"
    >
      {title}
    </h2>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-[340px] left-[50%] z-0 h-[460px] w-[580px] -translate-x-[50%] rounded-full bg-gradient-to-r from-[#1C3C8C]/8 to-[#4A74D1]/5 blur-3xl"
    />
  </div>
);

interface FAQTabsProps {
  categories: Record<string, string>;
  selected: string;
  setSelected: (key: string) => void;
}

const FAQTabs: React.FC<FAQTabsProps> = ({ categories, selected, setSelected }) => (
  <div
    role="tablist"
    aria-label="FAQ categories"
    className="relative z-10 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2 sm:gap-3"
  >
    {Object.entries(categories).map(([key, label]) => {
      const isSelected = selected === key;
      return (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={isSelected}
          data-selected={isSelected ? 'true' : 'false'}
          onClick={() => setSelected(key)}
          className={cn(
            'faq-tabs__tab relative cursor-pointer overflow-hidden rounded-lg border px-2.5 sm:px-4 py-2.5 text-xs sm:text-[14px] font-semibold leading-tight sm:leading-none text-center sm:whitespace-nowrap transition-colors duration-300',
            isSelected
              ? 'border-[#1C3C8C] text-white'
              : 'border-[#D8E1EE] bg-[#F6F8FC] text-[#52607A] hover:border-[#1C3C8C]/40 hover:text-[#142D6B]'
          )}
        >
          <span className="relative z-10">{label}</span>
          <AnimatePresence>
            {isSelected && (
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute inset-0 z-0 bg-gradient-to-r from-[#1C3C8C] to-[#142D6B]"
              />
            )}
          </AnimatePresence>
        </button>
      );
    })}
  </div>
);

interface FAQListProps {
  faqData: Record<string, FAQItemData[]>;
  selected: string;
}

const FAQList: React.FC<FAQListProps> = ({ faqData, selected }) => (
  <div className="relative z-10 mx-auto mt-9 max-w-3xl">
    <AnimatePresence mode="wait">
      {Object.entries(faqData).map(([category, questions]) => {
        if (selected === category) {
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-3.5"
            >
              {questions.map((faq, index) => (
                <FAQItem key={`${category}-${index}`} {...faq} />
              ))}
            </motion.div>
          );
        }
        return null;
      })}
    </AnimatePresence>
  </div>
);

const FAQItem: React.FC<FAQItemData> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      animate={isOpen ? 'open' : 'closed'}
      className={cn(
        'faq-tabs__card rounded-2xl border transition-colors duration-200',
        isOpen
          ? 'border-[#A9C2EC] bg-[#F6F8FC]'
          : 'border-[#D8E1EE] bg-white hover:border-[#BDD0F0]'
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="faq-tabs__trigger flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
      >
        <span
          className={cn(
            'faq-tabs__question text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.4] transition-colors',
            isOpen ? 'text-[#142D6B]' : 'text-[#16213E]'
          )}
        >
          {question}
        </span>
        <motion.span
          variants={{
            open: { rotate: '45deg' },
            closed: { rotate: '0deg' },
          }}
          transition={{ duration: 0.2 }}
          className={cn(
            'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors',
            isOpen
              ? 'border-[#1C3C8C] bg-[#1C3C8C] text-white'
              : 'border-[#D8E1EE] bg-[#F6F8FC] text-[#1C3C8C]'
          )}
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : '0px',
          marginBottom: isOpen ? '18px' : '0px',
        }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        className="overflow-hidden px-5"
      >
        <p className="faq-tabs__answer text-[15px] sm:text-[15.5px] font-normal leading-[1.65] text-[#52607A]">
          {answer}
        </p>
      </motion.div>
    </motion.div>
  );
};
