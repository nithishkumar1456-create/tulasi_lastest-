import React from 'react';

const WHEN_HELP_ITEMS = [
  {
    subtitle: '01 · PERSISTENT SYMPTOMS',
    title: 'The issue has persisted for a long time',
    desc: 'The issues that you are experiencing are not settling on their own and require immediate intervention.',
    img: './src/assets/images/calm_mind_sanctuary_1796811851537.jpg',
  },
  {
    subtitle: '02 · WORK, STUDIES & RELATIONSHIPS',
    title: 'Daily life is affected',
    desc: 'Your work, studies and relationships are experiencing a downfall and becoming harder to manage.',
    img: './src/assets/images/online_video_consultation_1796811854352.jpg',
  },
  {
    subtitle: '03 · TREATMENT REVIEW',
    title: 'Medication management is inadequate',
    desc: 'If you have moved to Bangalore and you feel like the sudden lifestyle is taking over your mental health and you feel that the current treatment is not up to the mark, medication management is necessary.',
    img: './src/assets/images/family_support_lounge_1796811852478.jpg',
  },
];

export function WhenHelpSection() {
  return (
    <section id="when-help" className="go-when-help" aria-labelledby="when-help-heading">
      <div className="container">
        <div className="go-when-help__head">
          <p className="go-eyebrow">When to Reach Out</p>
          <h2 id="when-help-heading" className="go-display-title">
            When a best psychiatrist in Bangalore can help
          </h2>
          <p className="go-when-help__lead">
            There are a variety of conditions where you can consult a psychiatrist easily and get
            structured help with concerns like these.
          </p>
        </div>

        <div className="hover-reveal-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {WHEN_HELP_ITEMS.map((card) => (
            <article
              key={card.title}
              tabIndex={0}
              className="hover-reveal-card relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[20px] p-6 transition-all duration-300"
            >
              <img
                src={card.img}
                alt={card.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="hover-reveal-card__scrim absolute inset-0" aria-hidden="true" />
              <div className="hover-reveal-card__content relative z-10">
                <p className="hover-reveal-card__subtitle">{card.subtitle}</p>
                <h3 className="hover-reveal-card__title">{card.title}</h3>
                <div className="hover-reveal-card__desc-wrap">
                  <p className="hover-reveal-card__desc">{card.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
