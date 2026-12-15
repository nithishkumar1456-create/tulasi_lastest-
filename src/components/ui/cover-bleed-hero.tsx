"use client"

import React, { useEffect, useRef, useState } from "react"
import { TulasiLogo3D } from "./tulasi-logo-3d"

/**
 * Cover Bleed Hero
 * A magazine-cover hero: giant two-line type on clean paper (line one flush left, line two
 * pushed to the right edge), one edge-to-edge photo across the lower half, and a tilted
 * 3D Tulasi Healthcare emblem (or product cut-out) that crosses the seam between type and
 * photo. The emblem is the shutter: click it and the frame flashes and develops the next
 * photo. The pointer gives the 3D emblem and the photo different depths.
 */

export type CoverBleedHeroPhoto = {
  src: string
  alt: string
  caption?: string
  objectPosition?: string
}

export type CoverBleedHeroProps = {
  brand?: string
  links?: { label: string; href: string }[]
  /** Optional eyebrow pill above the headline */
  eyebrow?: React.ReactNode
  /** Optional single-headline mode (replaces two-line split display heading) */
  headline?: React.ReactNode
  line1?: string
  line2?: string
  /** Optional credential or highlight line rendered above body copy */
  subtitle?: React.ReactNode
  body?: string
  ctaLabel?: string
  ctaHref?: string
  /** Additional quick-action buttons or trust metrics rendered cleanly beside/below the CTA */
  extraActions?: React.ReactNode
  /** Compact trust strip rendered under the CTA row */
  trustStrip?: React.ReactNode
  /** Transparent cut-out that crosses the seam (fallback when use3DLogo is false). */
  product?: string
  productAlt?: string
  /** Render the interactive 3D Tulasi Healthcare logo model instead of a static image */
  use3DLogo?: boolean
  /** Logo artwork URL mapped onto the 3D medallion */
  logo3DSrc?: string
  /** Hide internal cover-bleed nav when the site already mounts a sticky topbar */
  showNav?: boolean
  /** Wide photos (about 3:2). Clicking the emblem steps through them. */
  photos?: CoverBleedHeroPhoto[]
  paper?: string
  ink?: string
  height?: string | number
  className?: string
  headingId?: string
}

const DEFAULT_LOGO_3D = "./assets/aistudio/Tulas_Healthcare_Mental_Health_Logo_2a5f038f.png"

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500;600&display=swap"

const CSS =
  ".cbh-root{position:relative;width:100%;overflow:hidden;container-type:size;background:var(--cbh-paper);color:var(--cbh-ink);font-family:Inter,ui-sans-serif,system-ui,sans-serif;isolation:isolate}" +
  ".cbh-root *{box-sizing:border-box}" +
  ".cbh-root img{max-width:none;display:block}" +
  ".cbh-nav{position:absolute;top:clamp(12px,2.2cqh,22px);left:var(--cbh-g);right:var(--cbh-g);display:flex;align-items:center;justify-content:space-between;z-index:6;font-size:13px}" +
  ".cbh-brand{font-family:'Inter Tight',Inter,sans-serif;font-weight:500;font-size:15px;letter-spacing:-.01em;color:var(--cbh-ink);text-decoration:none}" +
  ".cbh-pill{display:flex;gap:clamp(12px,2cqw,28px);padding:7px clamp(12px,1.6cqw,20px);border:1px solid color-mix(in srgb,var(--cbh-ink) 16%,transparent);border-radius:999px;background:color-mix(in srgb,var(--cbh-paper) 75%,transparent)}" +
  ".cbh-pill a{color:color-mix(in srgb,var(--cbh-ink) 74%,transparent);text-decoration:none;font-size:12.5px;transition:color .2s}" +
  ".cbh-pill a:hover{color:var(--cbh-ink)}" +
  ".cbh-eyebrow{position:absolute;top:var(--cbh-nav);left:var(--cbh-g);right:var(--cbh-g);z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:8px}" +
  ".cbh-h{position:absolute;top:var(--cbh-head-top);left:var(--cbh-g);right:var(--cbh-g);margin:0;z-index:2;font-family:'Inter Tight',Inter,ui-sans-serif,sans-serif;font-weight:600;font-size:var(--cbh-h);line-height:.88;letter-spacing:-.045em;color:var(--cbh-ink);pointer-events:none}" +
  ".cbh-h span{display:block}" +
  ".cbh-h span:last-child{text-align:right}" +
  ".cbh-single-stack{position:absolute;top:var(--cbh-head-top);left:var(--cbh-g);right:var(--cbh-g);z-index:5;display:flex;flex-direction:column;gap:clamp(10px,1.6cqh,16px);pointer-events:none}" +
  ".cbh-h-single{margin:0;max-width:min(940px,88cqw);font-family:'Inter Tight',Inter,ui-sans-serif,sans-serif;font-weight:600;font-size:clamp(26px,min(3.3cqw,5.1cqh),44px);line-height:1.08;letter-spacing:-.03em;color:var(--cbh-ink);text-wrap:balance}" +
  ".cbh-side-inline{width:min(480px,43cqw);display:flex;flex-direction:column;gap:clamp(7px,1.2cqh,12px);pointer-events:auto}" +
  ".cbh-side{position:absolute;top:calc(var(--cbh-head-top) + var(--cbh-h)*1.02);left:var(--cbh-g);width:min(455px,43cqw);z-index:5;display:flex;flex-direction:column;gap:clamp(6px,1.1cqh,11px)}" +
  ".cbh-sub{font-size:clamp(11.5px,1.15cqw,13.5px);font-weight:600;color:var(--cbh-ink);line-height:1.35;margin:0}" +
  ".cbh-side p.cbh-body,.cbh-side-inline p.cbh-body{margin:0;font-size:clamp(13px,1.25cqw,15px);line-height:1.48;color:color-mix(in srgb,var(--cbh-ink) 76%,transparent);text-wrap:pretty}" +
  ".cbh-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px}" +
  ".cbh-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 18px;border-radius:999px;background:var(--cbh-ink);color:#FFFFFF!important;font-size:13px;font-weight:600;text-decoration:none;letter-spacing:-.005em;transition:transform .2s cubic-bezier(.22,1,.36,1),opacity .2s,background-color .2s;white-space:nowrap;min-height:40px}" +
  ".cbh-cta-wa{background:#16845B;color:#FFFFFF!important}" +
  ".cbh-cta-wa:hover{background:#126B4A;opacity:1}" +
  ".cbh-cta:hover{opacity:.92;transform:translateY(-1px)}" +
  ".cbh-cta svg{width:14px;height:14px;transition:transform .2s cubic-bezier(.22,1,.36,1)}" +
  ".cbh-cta:hover svg{transform:translateX(3px)}" +
  ".cbh-trust{display:flex;flex-wrap:wrap;align-items:center;gap:12px;font-size:12px;color:color-mix(in srgb,var(--cbh-ink) 76%,transparent)}" +
  ".cbh-photo{position:absolute;top:var(--cbh-seam);left:0;right:0;bottom:0;overflow:hidden;z-index:1;background:#0e1e48;cursor:pointer}" +
  ".cbh-photo img{position:absolute;inset:-2%;width:104%;height:104%;object-fit:cover;transform:translate3d(calc(var(--cbh-px,0)*-12px),calc(var(--cbh-py,0)*-8px),0) scale(1.03);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .45s cubic-bezier(.22,1,.36,1)}" +
  ".cbh-photo-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,28,74,.18) 0%,rgba(12,28,74,.06) 45%,rgba(12,28,74,.52) 100%);pointer-events:none;z-index:2}" +
  ".cbh-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:4;transition:opacity .45s ease-out}" +
  ".cbh-flash.on{opacity:.85;transition:none}" +
  ".cbh-cam{position:absolute;left:var(--cbh-cam-x,50%);top:var(--cbh-cam-y,53%);width:var(--cbh-cam-w,clamp(176px,22cqw,286px));aspect-ratio:1/1;border:0;padding:0;background:none;cursor:pointer;z-index:6;transform-origin:center;transform:translate(-50%,-50%) translate3d(calc(var(--cbh-px,0)*18px),calc(var(--cbh-py,0)*12px),0);transition:transform .45s cubic-bezier(.22,1,.36,1);outline:none;border-radius:999px}" +
  ".cbh-cam:focus-visible{box-shadow:0 0 0 3px var(--cbh-paper),0 0 0 6px var(--cbh-ink)}" +
  ".cbh-cam:hover{transform:translate(-50%,-50%) translate3d(calc(var(--cbh-px,0)*18px),calc(var(--cbh-py,0)*12px),0) scale(1.045)}" +
  ".cbh-cam:active{transform:translate(-50%,-50%) translate3d(calc(var(--cbh-px,0)*18px),calc(var(--cbh-py,0)*12px),0) scale(.97)}" +
  ".cbh-cam-img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 28px 36px rgba(14,28,68,.38)) drop-shadow(0 6px 12px rgba(14,28,68,.2));user-select:none;-webkit-user-drag:none}" +
  ".cbh-cam-3d{width:100%;height:100%;filter:drop-shadow(0 24px 32px rgba(12,28,74,.34)) drop-shadow(0 6px 12px rgba(12,28,74,.2))}" +
  ".cbh-cam-hint{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);padding:4px 10px;border-radius:999px;background:rgba(15,36,88,.84);backdrop-filter:blur(6px);color:#fff;font-size:10.5px;font-weight:600;letter-spacing:.03em;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .22s ease,transform .22s ease;box-shadow:0 4px 12px rgba(12,28,74,.25)}" +
  ".cbh-cam:hover .cbh-cam-hint,.cbh-cam:focus-visible .cbh-cam-hint{opacity:1;transform:translateX(-50%) translateY(-2px)}" +
  ".cbh-caption{position:absolute;left:var(--cbh-g);bottom:clamp(12px,2cqh,20px);z-index:5;display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:rgba(14,32,78,.72);backdrop-filter:blur(8px);color:#fff;font-size:12px;font-weight:500;letter-spacing:.01em;max-width:calc(100% - 110px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".cbh-count{position:absolute;right:var(--cbh-g);bottom:clamp(12px,2cqh,20px);z-index:5;font-size:11.5px;font-weight:600;letter-spacing:.14em;color:#fff;padding:6px 11px;border-radius:999px;background:rgba(14,32,78,.72);backdrop-filter:blur(8px);font-variant-numeric:tabular-nums}" +
  ".cbh-root{--cbh-g:clamp(16px,3cqw,40px);--cbh-nav:clamp(16px,2.5cqh,26px);--cbh-head-top:clamp(46px,7.2cqh,74px);--cbh-h:clamp(48px,min(10.6cqw,16.2cqh),148px);--cbh-seam:56%}" +
  ".cbh-root.cbh-with-nav{--cbh-nav:clamp(54px,8.5cqh,86px);--cbh-head-top:clamp(58px,9cqh,92px)}" +
  "@container (max-width:980px){.cbh-root{--cbh-h:clamp(46px,min(10.8cqw,13.5cqh),104px);--cbh-seam:56%;--cbh-cam-x:58%;--cbh-cam-y:56%;--cbh-cam-w:clamp(160px,23cqw,230px)}.cbh-side,.cbh-side-inline{width:min(360px,48cqw)}.cbh-h-single{font-size:clamp(24px,3.6cqw,34px)}}" +
  "@container (max-width:680px){.cbh-root{--cbh-nav:14px;--cbh-head-top:46px;--cbh-h:clamp(38px,11.8cqw,56px);--cbh-seam:61%;--cbh-cam-x:78%;--cbh-cam-y:63%;--cbh-cam-w:clamp(132px,34cqw,174px)}.cbh-pill{display:none}.cbh-side{top:calc(var(--cbh-head-top) + var(--cbh-h)*1.96);width:auto;right:var(--cbh-g);gap:8px}.cbh-side-inline{width:100%;gap:8px}.cbh-h-single{max-width:100%;font-size:clamp(21px,6cqw,28px);line-height:1.12}.cbh-side p.cbh-body,.cbh-side-inline p.cbh-body{font-size:12.5px;line-height:1.42}.cbh-cta{padding:8px 14px;font-size:12.5px;min-height:38px}.cbh-trust{gap:8px;font-size:11px}.cbh-caption{font-size:11px;padding:5px 10px}}" +
  "@media (prefers-reduced-motion:reduce){.cbh-photo img,.cbh-cam{transform:none!important;transition:none!important}.cbh-cam{transform:translate(-50%,-50%)!important}}"

function ensureAssets() {
  if (typeof document === "undefined") return
  if (!document.querySelector('link[data-cbh-font="1"]')) {
    const l = document.createElement("link")
    l.rel = "stylesheet"
    l.href = FONT_HREF
    l.setAttribute("data-cbh-font", "1")
    document.head.appendChild(l)
  }
  const existing = document.querySelector<HTMLStyleElement>('style[data-cbh-css="1"]')
  if (!existing) {
    const s = document.createElement("style")
    s.setAttribute("data-cbh-css", "1")
    s.textContent = CSS
    document.head.appendChild(s)
  } else if (existing.textContent !== CSS) {
    existing.textContent = CSS
  }
}

const DEFAULT_PHOTOS: CoverBleedHeroPhoto[] = [
  {
    src: "./src/assets/images/clinic_consultation_room_1796811850845.jpg",
    alt: "Private psychiatric consultation suite at Tulasi Healthcare JP Nagar, Bangalore",
    caption: "Private In-Clinic Suite · JP Nagar 4th Phase, Bangalore",
    objectPosition: "50% 45%",
  },
  {
    src: "./assets/aistudio/Dr._Anu_Yadav_Psychiatric_Care_Hero_5857d615.png",
    alt: "Dr. Anu Yadav, Consultant Psychiatrist at Tulasi Healthcare Bangalore",
    caption: "Dr. Anu Yadav · MBBS, MD (Psychiatry) · Mon–Sat, 10 AM–5 PM",
    objectPosition: "50% 18%",
  },
  {
    src: "./src/assets/images/jp_nagar_clinic_interior_1796811855443.jpg",
    alt: "Calm outpatient interior at Tulasi Healthcare JP Nagar clinic",
    caption: "Unhurried, Discreet Outpatient Environment",
    objectPosition: "50% 50%",
  },
  {
    src: "./src/assets/images/online_video_consultation_1796811854352.jpg",
    alt: "Confidential online video psychiatric consultation with Tulasi Healthcare",
    caption: "Private Video Consultations Available Across Bangalore & India",
    objectPosition: "50% 42%",
  },
]

export function CoverBleedHero({
  brand = "Tulasi Healthcare",
  links = [
    { label: "Dr. Anu Yadav", href: "#doctor-heading" },
    { label: "Concerns", href: "#conditions" },
    { label: "OPD Visit", href: "#callback-form" },
    { label: "Location", href: "#location" },
  ],
  eyebrow,
  headline,
  line1 = "Psychiatrist",
  line2 = "in Bangalore",
  subtitle,
  body,
  ctaLabel = "Book OPD Consultation",
  ctaHref = "#callback-form",
  extraActions,
  trustStrip,
  product,
  productAlt = "Tulasi Healthcare 3D emblem — click to view next clinic photo",
  use3DLogo = true,
  logo3DSrc = DEFAULT_LOGO_3D,
  showNav = false,
  photos = DEFAULT_PHOTOS,
  paper = "#F6F8FC",
  ink = "#142D6B",
  height = "clamp(640px, calc(100svh - 64px), 780px)",
  className = "",
  headingId = "hero-main-heading",
}: CoverBleedHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pointerXRef = useRef<number>(0)
  const pointerYRef = useRef<number>(0)
  const [idx, setIdx] = useState(0)
  const [flash, setFlash] = useState(false)
  const [kickTrigger, setKickTrigger] = useState(0)
  const [camHovered, setCamHovered] = useState(false)
  const flashTimer = useRef<number | null>(null)

  useEffect(() => {
    ensureAssets()
    return () => {
      if (flashTimer.current) clearTimeout(flashTimer.current)
    }
  }, [])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1
    pointerXRef.current = nx
    pointerYRef.current = ny
    e.currentTarget.style.setProperty("--cbh-px", nx.toFixed(3))
    e.currentTarget.style.setProperty("--cbh-py", ny.toFixed(3))
  }

  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerXRef.current = 0
    pointerYRef.current = 0
    e.currentTarget.style.setProperty("--cbh-px", "0")
    e.currentTarget.style.setProperty("--cbh-py", "0")
  }

  const shoot = () => {
    setKickTrigger((k) => k + 1)
    if (photos.length < 2) return
    setFlash(true)
    setIdx((i) => (i + 1) % photos.length)
    if (flashTimer.current) clearTimeout(flashTimer.current)
    flashTimer.current = window.setTimeout(() => setFlash(false), 60)
  }

  const activePhoto = photos[idx] ?? photos[0]

  return (
    <div
      ref={rootRef}
      className={`cbh-root${showNav ? " cbh-with-nav" : ""}${className ? " " + className : ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        {
          height: typeof height === "number" ? `${height}px` : height,
          "--cbh-paper": paper,
          "--cbh-ink": ink,
        } as React.CSSProperties
      }
    >
      {showNav && (
        <nav className="cbh-nav" aria-label="Hero navigation">
          <a className="cbh-brand" href="#top">
            {brand}
          </a>
          <div className="cbh-pill">
            {links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <span style={{ width: 64 }} aria-hidden="true" />
        </nav>
      )}

      {!showNav && eyebrow && <div className="cbh-eyebrow">{eyebrow}</div>}

      {headline ? (
        <div className="cbh-single-stack">
          <h1 id={headingId} className="cbh-h-single">
            {headline}
          </h1>
          <div className="cbh-side-inline">
            {subtitle && <p className="cbh-sub">{subtitle}</p>}
            {body && <p className="cbh-body">{body}</p>}
            {(ctaLabel || extraActions) && (
              <div className="cbh-actions">
                {ctaLabel && (
                  <a className="cbh-cta" href={ctaHref}>
                    <span>{ctaLabel}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                )}
                {extraActions}
              </div>
            )}
            {trustStrip && <div className="cbh-trust">{trustStrip}</div>}
          </div>
        </div>
      ) : (
        <>
          <h1 id={headingId} className="cbh-h">
            <span>{line1}</span>
            <span>{line2}</span>
          </h1>

          <div className="cbh-side">
            {subtitle && <p className="cbh-sub">{subtitle}</p>}
            {body && <p className="cbh-body">{body}</p>}
            {(ctaLabel || extraActions) && (
              <div className="cbh-actions">
                {ctaLabel && (
                  <a className="cbh-cta" href={ctaHref}>
                    <span>{ctaLabel}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                )}
                {extraActions}
              </div>
            )}
            {trustStrip && <div className="cbh-trust">{trustStrip}</div>}
          </div>
        </>
      )}

      <div
        className="cbh-photo"
        onClick={shoot}
        role="region"
        aria-label="Tulasi Healthcare clinic showcase — click to view next photo"
      >
        {photos.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            fetchPriority={i === 0 ? "high" : undefined}
            style={{
              opacity: i === idx ? 1 : 0,
              objectPosition: p.objectPosition ?? "50% 50%",
            }}
          />
        ))}
        <div className="cbh-photo-scrim" aria-hidden="true" />
        <div className={`cbh-flash${flash ? " on" : ""}`} aria-hidden="true" />
        {activePhoto?.caption && (
          <div className="cbh-caption" aria-live="polite">
            {activePhoto.caption}
          </div>
        )}
        {photos.length > 1 && (
          <div className="cbh-count" aria-hidden="true">
            {String(idx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
          </div>
        )}
      </div>

      <button
        type="button"
        className="cbh-cam"
        onClick={shoot}
        onMouseEnter={() => setCamHovered(true)}
        onMouseLeave={() => setCamHovered(false)}
        aria-label={productAlt}
        title="Click the 3D Tulasi emblem to cycle clinic photos"
      >
        {use3DLogo ? (
          <div className="cbh-cam-3d">
            <TulasiLogo3D
              pointerXRef={pointerXRef}
              pointerYRef={pointerYRef}
              kickTrigger={kickTrigger}
              hovered={camHovered}
              logoSrc={logo3DSrc}
            />
          </div>
        ) : product ? (
          <img className="cbh-cam-img" src={product} alt="" draggable={false} />
        ) : null}
        <span className="cbh-cam-hint" aria-hidden="true">
          Tap emblem · Next view
        </span>
      </button>
    </div>
  )
}

export default CoverBleedHero
