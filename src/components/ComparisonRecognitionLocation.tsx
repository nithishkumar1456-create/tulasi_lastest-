import React from 'react';
import { ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    criteria: 'Daily cost',
    tulasi: '₹2,500 – ₹15,000 / day',
    other: '₹6,000 – ₹25,000 / day',
    tulasiTick: false,
    otherCross: false,
  },
  {
    criteria: 'Established',
    tulasi: '2002 — 23 years specialised',
    other: 'Often 5–10 years',
    tulasiTick: false,
    otherCross: false,
  },
  {
    criteria: 'Bed capacity',
    tulasi: '250 beds, Delhi NCR network',
    other: 'Typically under 100 beds',
    tulasiTick: false,
    otherCross: false,
  },
  {
    criteria: 'Cashless insurance',
    tulasi: 'SBI General + Future Generali',
    other: 'Rarely empanelled',
    tulasiTick: true,
    otherCross: true,
  },
  {
    criteria: 'Advanced therapies',
    tulasi: 'ECT, deep TMS, VR, Art & Dance',
    other: 'Limited availability',
    tulasiTick: true,
    otherCross: true,
  },
  {
    criteria: 'Family stays',
    tulasi: 'Custodian care available',
    other: 'Not offered',
    tulasiTick: true,
    otherCross: true,
  },
  {
    criteria: 'Awards & recognition',
    tulasi: 'National & Asia level (2024–26)',
    other: 'Limited or none',
    tulasiTick: true,
    otherCross: true,
  },
];

const AWARDS = [
  {
    yr: '2025',
    name: 'Psychiatrist of the Year',
    scope: 'National',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/award1.webp',
  },
  {
    yr: '2025',
    name: 'Best Psychiatric Hospital',
    scope: 'Asia Excellence',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/award2.webp',
  },
  {
    yr: '2025',
    name: 'Excellence in Clinical Services',
    scope: 'Psychiatry North',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/award3.webp',
  },
  {
    yr: '2025',
    name: 'Institutional Excellence',
    scope: 'National',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/award5.webp',
  },
  {
    yr: '2025',
    name: 'Excellence in Rehabilitation',
    scope: 'Regional',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/award6.webp',
  },
];

export function ComparisonSection() {
  return (
    <section id="comparison" className="go-comparison" aria-labelledby="comparison-heading">
      <div className="container">
        <div className="go-comparison__head">
          <p className="go-eyebrow">Clinical &amp; Operational Comparison</p>
          <h2 id="comparison-heading" className="go-display-title">
            Tulasi Healthcare vs Other Facilities
          </h2>
          <p className="go-comparison__lead">
            23 years treating the most complex psychiatric and deaddiction cases across North India.
            Here is how we compare on the measures that matter most.
          </p>
        </div>

        <div className="ctable-wrap">
          <table className="ctable">
            <thead>
              <tr>
                <th scope="col">Criteria</th>
                <th scope="col" className="col-us">
                  Tulasi Healthcare
                </th>
                <th scope="col">Other Facilities</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criteria}>
                  <td>{row.criteria}</td>
                  <td className="col-us-cell tabular-nums">
                    {row.tulasiTick && (
                      <span className="ctick" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    {row.tulasi}
                  </td>
                  <td className="tabular-nums">
                    {row.otherCross && (
                      <span className="ccross" aria-hidden="true">
                        ✕
                      </span>
                    )}
                    {row.other}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function RecognitionSection() {
  return (
    <section id="recognition" className="go-awards" aria-labelledby="recognition-heading">
      <div className="container">
        <div className="go-awards__head">
          <p className="go-eyebrow go-eyebrow--light">Awards &amp; Distinctions</p>
          <h2 id="recognition-heading" className="go-display-title go-display-title--light">
            Recognition
          </h2>
        </div>

        <div className="go-awards__grid" aria-label="Tulasi Healthcare awards and recognition">
          <div className="go-awards__track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="go-awards__group"
                aria-hidden={dup === 1 ? 'true' : undefined}
              >
                {AWARDS.map((item) => (
                  <article key={`${dup}-${item.name}`} className="go-award-card">
                    <div className="go-award-card__media">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                      />
                    </div>
                    <span className="go-award-card__yr tabular-nums">{item.yr}</span>
                    <h3 className="go-award-card__name">{item.name}</h3>
                    <p className="go-award-card__scope">{item.scope}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section id="location" className="go-location" aria-labelledby="location-heading">
      <div className="container">
        <div className="go-location__head">
          <p className="go-eyebrow">JP Nagar 4th Phase, Bengaluru</p>
          <h2 id="location-heading" className="go-display-title">
            Visit us in JP Nagar
          </h2>
        </div>

        <div className="go-location__layout">
          <div className="go-location__details">
            <dl className="go-doctor__ledger">
              <div className="go-doctor__row">
                <dt>Clinic Address</dt>
                <dd>
                  <address className="go-location__address">
                    166, 4th Cross Road, opposite Clarence Public School, JP Nagar 4th Phase,
                    Dollar Layout, Bengaluru, Karnataka 560078
                  </address>
                </dd>
              </div>
              <div className="go-doctor__row">
                <dt>OPD Hours</dt>
                <dd>Monday to Saturday, 10:00 am to 5:00 pm</dd>
              </div>
              <div className="go-doctor__row">
                <dt>Dr. Anu Yadav</dt>
                <dd className="tabular-nums">
                  Mon, Wed &amp; Fri: 3:00 PM – 7:00 PM · Tue, Thu &amp; Sat: 11:00 AM – 2:00 PM
                </dd>
              </div>
              <div className="go-doctor__row">
                <dt>Phone</dt>
                <dd>
                  <a
                    href="tel:+917707070001"
                    data-config="phone-link"
                    data-conversion="call"
                    className="font-semibold text-[#1C3C8C]"
                  >
                    <span data-config="phone-display">+91 77070 70001</span>
                  </a>
                </dd>
              </div>
            </dl>

            <div className="go-location__actions">
              <a
                href="https://maps.google.com/?q=166,+4th+Cross+Road,+opposite+Clarence+Public+School,+JP+Nagar+4th+Phase,+Dollar+Layout,+Bengaluru,+Karnataka+560078"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <MapPin className="h-4 w-4" />
                <span>Get directions</span>
                <ArrowUpRight className="h-4 w-4" />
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

          <div className="location__map relative overflow-hidden rounded-[22px] border border-[#D8E1EE] shadow-md">
            <img
              src="./assets/img/jp-nagar-map.webp"
              alt="Map of Tulasi Healthcare at 166, 4th Cross Road, opposite Clarence Public School, JP Nagar 4th Phase, Bengaluru"
              width={800}
              height={520}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="location__hours-pill">
              <Clock className="h-4 w-4 text-[#1C3C8C]" />
              <span>Mon – Sat · 10:00 am – 5:00 pm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
