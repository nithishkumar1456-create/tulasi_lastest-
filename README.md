# Tulasi Healthcare — Google Ads Landing Page Template (Frontend Only)

Reusable, mobile-first paid-search landing page built with React 18, TypeScript, Vite, and plain CSS custom properties (no Tailwind, no UI kits, no backend, and no browser-side AI API keys).

Default configured page: **Psychiatrist in Bangalore – Dr Anu Yadav – JP Nagar Clinic**.

---

## Quick Start

```bash
npm install
npm run dev
npm run build
```

---

## Reusing This Template for Other Cities & Specialties

All page copy, clinic metadata, doctors, fees, hours, FAQs, testimonials, and contact links live in a single file:

- `src/config/pageConfig.ts`

To launch sister pages (Gurgaon, Delhi, Noida, ADHD, Autism, Dementia, Psychologist, Counsellor, or Inpatient Admission):

1. Duplicate or swap `pageConfig` in `src/config/pageConfig.ts` with the target page's `pageId`, `seo`, `contact`, `fee`, `hero`, `primaryDoctor`, `conditions`, `location`, and `faqs`.
2. **Multi-doctor pages** (e.g. Gurgaon, Delhi, Noida): populate `additionalDoctors` and set `showDoctorGridExample: true` to render the reusable `<DoctorGrid />` / `<DoctorCard />` components.
3. **Admission / Urgent variant**: set `variant: 'urgent'` in `pageConfig.ts` (or preview via `?variant=urgent`). This activates `body.theme-urgent` (terracotta `#B3452F` primary accents, 24×7 helpline banner, flatter card surface).

---

## 3D Logo Intro (`src/components/intro/LogoIntro.tsx`)

- Lazy-loaded via `React.lazy()` and dynamic `import('three')` so Three.js is excluded from the initial bundle.
- Automatically skipped when `prefers-reduced-motion: reduce`, `Save-Data`, `2g`/`slow-2g`, `sessionStorage.introSeen === '1'`, `window.scrollY > 0`, or WebGL is unavailable.
- Includes a `2.5s` asset load timeout and a `4.5s` hard failsafe that always removes the veil and leaves the static SVG emblem visible.
- **How to add your real 3D model**:
  1. Export a lightweight GLB (`<= 150 KB`, optional Draco compression) and place it at:
     `public/assets/3d/logo.glb`
  2. If Draco-compressed, place the Draco decoder files (`draco_decoder.wasm`, `draco_wasm_wrapper.js`) in `public/assets/draco/`.
  3. Until `logo.glb` is present, a clean procedural leaf placeholder renders automatically.

---

## Calm Companion & Backend Wiring (`src/config/companion.config.ts`)

- Runs on `PROVIDER: 'mock'` by default (zero network calls, zero API keys in frontend).
- Crisis keyword screening (`src/components/companion/safety.ts`) runs synchronously in the browser **before** any provider call and immediately displays `<CrisisCard />` in plum/lavender (no red).
- Conversation history stays in React memory for the current page session only (no `localStorage`, no cookies).
- **How to switch to a live backend**:
  1. Keep `src/config/system-prompt.txt` on your **backend server** (never load or expose system prompts or API keys in the browser).
  2. Expose a `POST` endpoint (for example `/api/companion`) that accepts:
     ```json
     {
       "messages": [
         { "role": "user", "text": "..." }
       ]
     }
     ```
     and returns either a plain-text chunked stream or `{ "reply": "..." }`.
  3. Update `src/config/companion.config.ts`:
     - Set `PROVIDER: 'http'`
     - Set `COMPANION_ENDPOINT: 'https://your-backend.example.com/api/companion'`

---

## Conversion Tracking & UTM Capture (`src/lib/tracking.ts`)

- Paste your Google Ads / Google Tag Manager snippet into `index.html` at the clearly marked `AD TEAM TRACKING SNIPPET PLACEHOLDER`.
- Every Call CTA (`data-conversion="call"`), WhatsApp CTA (`data-conversion="whatsapp"`), and Callback Form submit (`data-conversion="form"`) pushes:
  ```js
  window.dataLayer.push({
    event: 'conversion',
    conversion_type: 'call' | 'whatsapp' | 'form',
    page: pageConfig.pageId,
  });
  ```
- Calm Companion interactions push:
  ```js
  window.dataLayer.push({
    event: 'companion',
    action: 'open' | 'breathe_start' | 'chat_start' | 'crisis_shown' | 'callback_cta_click',
  });
  ```
- Callback form submissions automatically attach `utm_source`, `utm_campaign`, and `utm_term` from the landing page URL.

---

## Content to Confirm Before Launch

Do not publish this page until every placeholder below has been confirmed and replaced in `src/config/pageConfig.ts`, `src/config/companion.config.ts`, `index.html`, and `public/assets/`:

1. **Phone & WhatsApp numbers**: Replace `[PHONE: +91 XXXXX XXXXX]`, `tel:+910000000000`, and `whatsappNumber: '910000000000'` with verified JP Nagar clinic / call-tracking numbers.
2. **Consultation fee & duration**: Replace `₹[FEE]` and `[DURATION, e.g. 20–30 minutes]` in `fee`, `hero.subline`, `visitSteps`, `location.feeLine`, and `faqs`.
3. **Google rating & review count**: Replace `[RATING]` and `[N]` in `rating` and `trustStrip`.
4. **Trust strip credentials**: Replace `[X]+ years`, `[AWARD]`, and `[ORGANISATION]` with verified figures and awards.
5. **Doctor profile (Dr Anu Yadav)**:
   - Replace `[QUALIFICATIONS: e.g. MBBS, MD (Psychiatry)]`
   - Replace `[REG. NO.]` with verified State Medical Council / NMC registration number
   - Replace `[X]+ years of experience`
   - Replace `[LANGUAGE 1]`, `[LANGUAGE 2]`, `[LANGUAGE 3]`
   - Replace `[CONSULTATION HOURS]`
   - Confirm final 3–4 line warm biography
   - Replace `public/assets/images/dr-anu-yadav-placeholder.webp` with a natural-light 4:5 portrait WebP (`480×600` or `800×1000`) and update `photoLabel` / caption as desired.
6. **Verified patient reviews**: Replace all three `[Placeholder: replace with verified review...]` quotes in `testimonials.items` with real, consented, initials-only patient reviews.
7. **Clinic address, landmark, hours & map**:
   - Replace `[FULL CLINIC ADDRESS]` and `[LANDMARK]`
   - Confirm `openDays`, `openHour`, `closeHour`, `displayLabel`, and `nextCallLabel` (IST)
   - Confirm exact Google Maps URL (`mapsUrl`) and replace `public/assets/images/jp-nagar-map-placeholder.webp` with a real 16:10 map image or approved embed.
8. **Privacy & legal copy**: Confirm exact clinical confidentiality / DPDP wording in `privacy.legalPlaceholder` and verify `footer.privacyPolicyUrl` and `footer.termsUrl`.
9. **Crisis helpline number**: Replace `[HELPLINE NUMBER: to be confirmed]` in `src/config/companion.config.ts` with a verified 24×7 Indian mental health helpline (e.g. Tele-MANAS / Vandrevala / KIRAN as approved by clinical team).
10. **Callback form endpoint**: Set `form.endpoint` in `src/config/pageConfig.ts` to the production CRM/webhook URL and switch `form.demoMode` to `false`.
11. **SEO & tracking**: Replace `[CANONICAL-SLUG]` in `index.html` and `pageConfig.seo.canonicalUrl`, and paste the Google Ads / GTM snippet in `index.html`.
12. **3D Logo asset**: Drop the final `logo.glb` into `public/assets/3d/logo.glb` (optional; falls back cleanly to the static emblem or procedural placeholder).
13. **Companion system prompt**: Populate `src/config/system-prompt.txt` on the backend service when enabling `PROVIDER: 'http'`.
