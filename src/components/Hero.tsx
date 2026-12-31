import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { heroContent } from '../data/content';

const STARS = [
  { cx: 92, cy: 64, r: 1.2, delay: '0s', opacity: 0.7 },
  { cx: 188, cy: 112, r: 1.0, delay: '1.1s', opacity: 0.55 },
  { cx: 268, cy: 52, r: 1.5, delay: '2.3s', opacity: 0.85 },
  { cx: 356, cy: 138, r: 0.9, delay: '0.6s', opacity: 0.45 },
  { cx: 432, cy: 76, r: 1.3, delay: '1.8s', opacity: 0.75 },
  { cx: 524, cy: 48, r: 1.1, delay: '3.1s', opacity: 0.6 },
  { cx: 618, cy: 118, r: 1.4, delay: '0.9s', opacity: 0.8 },
  { cx: 704, cy: 62, r: 1.0, delay: '2.5s', opacity: 0.5 },
  { cx: 786, cy: 134, r: 1.3, delay: '1.4s', opacity: 0.65 },
  { cx: 882, cy: 44, r: 1.6, delay: '2.9s', opacity: 0.85 },
  { cx: 958, cy: 96, r: 1.0, delay: '0.3s', opacity: 0.55 },
  { cx: 1054, cy: 66, r: 1.2, delay: '1.9s', opacity: 0.7 },
  { cx: 1142, cy: 122, r: 1.5, delay: '3.4s', opacity: 0.8 },
  { cx: 1228, cy: 56, r: 1.0, delay: '0.8s', opacity: 0.5 },
  { cx: 1316, cy: 108, r: 1.3, delay: '2.1s', opacity: 0.7 },
  { cx: 1384, cy: 72, r: 1.1, delay: '1.6s', opacity: 0.6 },
  { cx: 146, cy: 168, r: 0.9, delay: '2.7s', opacity: 0.45 },
  { cx: 492, cy: 162, r: 1.0, delay: '0.4s', opacity: 0.5 },
  { cx: 1012, cy: 158, r: 0.9, delay: '2.2s', opacity: 0.45 },
  { cx: 1282, cy: 166, r: 1.1, delay: '1.2s', opacity: 0.55 },
];

export function Hero() {
  const ridge1Ref = useRef<SVGGElement>(null);
  const ridge2Ref = useRef<SVGGElement>(null);
  const ridge3Ref = useRef<SVGGElement>(null);
  const ridge4Ref = useRef<SVGGElement>(null);
  const starsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId: number | null = null;

    const resetTransforms = () => {
      if (starsRef.current) starsRef.current.style.transform = '';
      if (ridge1Ref.current) ridge1Ref.current.style.transform = '';
      if (ridge2Ref.current) ridge2Ref.current.style.transform = '';
      if (ridge3Ref.current) ridge3Ref.current.style.transform = '';
      if (ridge4Ref.current) ridge4Ref.current.style.transform = '';
    };

    const updateParallax = () => {
      rafId = null;
      if (!desktopQuery.matches || motionQuery.matches) {
        resetTransforms();
        return;
      }
      const y = Math.min(window.scrollY, 900);
      if (starsRef.current) starsRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
      if (ridge1Ref.current) ridge1Ref.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
      if (ridge2Ref.current) ridge2Ref.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      if (ridge3Ref.current) ridge3Ref.current.style.transform = `translate3d(0, ${y * 0.075}px, 0)`;
      if (ridge4Ref.current) ridge4Ref.current.style.transform = `translate3d(0, ${y * 0.035}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const onPreferenceChange = () => {
      if (!desktopQuery.matches || motionQuery.matches) {
        resetTransforms();
      } else {
        updateParallax();
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    desktopQuery.addEventListener('change', onPreferenceChange);
    motionQuery.addEventListener('change', onPreferenceChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      desktopQuery.removeEventListener('change', onPreferenceChange);
      motionQuery.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[600px] sm:min-h-[680px] lg:min-h-[760px] flex-col justify-between overflow-hidden bg-[#10211D] text-[#F7F3EC]"
      style={{
        background:
          'linear-gradient(180deg, #0E1C19 0%, #1A2E28 28%, #5E3828 58%, #C86A34 80%, #E8924F 100%)',
      }}
    >
      {/* Layered South Sinai Twilight Dusk Illustration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="duskHorizonGlow" cx="56%" cy="62%" r="36%">
            <stop offset="0%" stopColor="#FFD29D" stopOpacity="0.52" />
            <stop offset="45%" stopColor="#E8924F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C86A34" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="campfireGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB866" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#E88B44" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D96B27" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tentGlow" cx="50%" cy="75%" r="60%">
            <stop offset="0%" stopColor="#FFC87A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D96B27" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="skyFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1C19" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#1A2E28" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#5E3828" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle depth haze at top */}
        <rect width="1440" height="520" fill="url(#skyFade)" />

        {/* Twinkling stars */}
        <g ref={starsRef}>
          {STARS.map((star, index) => (
            <circle
              key={index}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#F7F3EC"
              opacity={star.opacity}
              className={index % 2 === 0 ? 'animate-twinkle' : undefined}
              style={index % 2 === 0 ? { animationDelay: star.delay } : undefined}
            />
          ))}
        </g>

        {/* Dusk sun glow tucked behind distant peaks */}
        <circle cx="808" cy="468" r="270" fill="url(#duskHorizonGlow)" />
        <circle cx="808" cy="472" r="46" fill="#FCE2B8" opacity="0.28" />

        {/* Ridge 1 — Farthest Sinai peaks (warm dusk terracotta) */}
        <g ref={ridge1Ref}>
          <path
            d="M0 545 L95 505 L180 518 L272 468 L355 492 L448 438 L542 464 L645 418 L732 452 L832 406 L928 446 L1026 398 L1120 438 L1224 414 L1338 456 L1440 426 L1440 760 L0 760 Z"
            fill="#A6552F"
            opacity="0.72"
          />
        </g>

        {/* Ridge 2 — Second jagged massif */}
        <g ref={ridge2Ref}>
          <path
            d="M0 568 L118 524 L214 548 L328 486 L422 520 L526 472 L620 508 L718 470 L816 516 L934 462 L1042 504 L1158 468 L1264 514 L1368 484 L1440 506 L1440 760 L0 760 Z"
            fill="#783D27"
            opacity="0.88"
          />
        </g>

        {/* Ridge 3 — Mid canyon silhouette */}
        <g ref={ridge3Ref}>
          <path
            d="M0 600 L88 566 L192 590 L296 540 L398 576 L496 528 L612 568 L712 538 L828 576 L926 534 L1038 566 L1144 522 L1262 562 L1362 536 L1440 560 L1440 760 L0 760 Z"
            fill="#472C24"
          />
        </g>

        {/* Ridge 4 — Deep twilight ridge */}
        <g ref={ridge4Ref}>
          <path
            d="M0 644 L116 610 L232 636 L342 592 L456 626 L568 594 L684 624 L796 600 L908 622 L1034 584 L1156 618 L1278 588 L1384 616 L1440 602 L1440 760 L0 760 Z"
            fill="#1D2F2A"
          />
        </g>

        {/* Ridge 5 — Foreground Sinai Pine base with campsite */}
        <g>
          <path
            d="M0 684 Q180 656 360 676 T720 674 T1080 666 T1440 682 L1440 760 L0 760 Z"
            fill="#10211D"
          />

          {/* Classic flat-topped South Sinai acacia silhouette anchored on left slope */}
          <g aria-hidden="true">
            {/* Slender trunk & branching limbs */}
            <path
              d="M220 676 Q219 664 221 654 M221 657 Q212 650 203 647 M221 655 Q228 648 238 646 M220 656 Q221 649 221 645"
              fill="none"
              stroke="#10211D"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Layered flat-topped umbrella canopy */}
            <path
              d="M190 647 Q195 639 210 640 Q222 637 236 640 Q251 640 255 647 Q245 650 222 649 Q200 650 190 647 Z"
              fill="#10211D"
            />
            <ellipse cx="212" cy="642" rx="16" ry="4.5" fill="#10211D" />
            <ellipse cx="234" cy="643.5" rx="15" ry="4" fill="#10211D" />
            <ellipse cx="199" cy="645" rx="9" ry="3.2" fill="#10211D" />
            {/* Small companion scrub mound at trunk base */}
            <path
              d="M236 674 Q241 664 249 666 Q256 665 260 674 Z"
              fill="#10211D"
            />
          </g>

          {/* Low desert granite boulders & scrub cluster anchored on right slope */}
          <g aria-hidden="true">
            {/* Rounded Sinai granite boulders */}
            <path
              d="M1142 678 Q1146 666 1158 665 Q1168 665 1173 678 Z"
              fill="#10211D"
            />
            <path
              d="M1165 680 Q1172 662 1188 663 Q1200 665 1204 680 Z"
              fill="#10211D"
            />
            <path
              d="M1196 680 Q1203 670 1214 671 Q1221 672 1224 680 Z"
              fill="#10211D"
            />
            {/* Low desert scrub beside boulders */}
            <path
              d="M1152 672 Q1149 664 1144 660 M1153 672 Q1154 663 1156 658 M1155 672 Q1160 665 1164 661"
              fill="none"
              stroke="#10211D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="1146" cy="660" rx="5.5" ry="3.2" fill="#10211D" />
            <ellipse cx="1156" cy="658" rx="6.5" ry="3.5" fill="#10211D" />
            <ellipse cx="1163" cy="661.5" rx="5" ry="3" fill="#10211D" />
          </g>

          {/* Warm glowing tent & tiny campfire ember silhouette at base */}
          <g transform="translate(778, 650)">
            {/* Ambient tent ground glow */}
            <ellipse cx="18" cy="22" rx="44" ry="18" fill="url(#tentGlow)" />
            {/* Ambient campfire glow */}
            <circle cx="-18" cy="18" r="24" fill="url(#campfireGlow)" className="animate-ember" />

            {/* A-frame tent silhouette with lit amber door */}
            <polygon points="0,24 18,-2 38,24" fill="#162924" />
            <polygon points="10,24 18,3 27,24" fill="#E8924F" opacity="0.92" />
            <line x1="18" y1="3" x2="18" y2="24" stroke="#162924" strokeWidth="1.2" opacity="0.65" />

            {/* Tiny campfire flame + stones */}
            <ellipse cx="-18" cy="23" rx="6" ry="2" fill="#0B1613" />
            <path
              d="M-21 22 Q-18 11 -15 22 Z"
              fill="#F5A65B"
              className="animate-ember"
            />
            <path
              d="M-19.5 22 Q-18 15 -16.5 22 Z"
              fill="#FFE4B5"
            />

            {/* Tiny sitting hiker silhouette */}
            <circle cx="-30" cy="15" r="2.2" fill="#10211D" />
            <path d="M-32 23 L-30 17 L-27 21 L-24 23 Z" fill="#10211D" />
          </g>
        </g>
      </svg>

      {/* Subtle contrast veil behind hero text without blurring the illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 24% 38%, rgba(14, 28, 25, 0.52) 0%, rgba(14, 28, 25, 0) 75%)',
        }}
      />

      {/* Hero foreground copy — sized to sit cleanly above the fold on 375px mobile */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-4 pb-32 pt-24 sm:px-6 sm:pb-44 sm:pt-32 lg:px-8 lg:pb-52 lg:pt-36">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/25 bg-[#0E1C19]/55 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F7F3EC] sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E88B44]" aria-hidden="true" />
          {heroContent.eyebrow}
        </p>

        <h1 className="mt-5 max-w-2xl font-display text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F7F3EC] sm:text-5xl lg:text-[4rem]">
          {heroContent.headline}
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3EC]/88 sm:mt-5 sm:text-lg">
          {heroContent.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-5">
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-[#D96B27] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0E1C19]/25 transition-colors hover:bg-[#E88B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10211D] focus-visible:ring-[#E88B44] sm:text-base"
          >
            {heroContent.primaryCta}
          </a>

          <a
            href="#what-we-do"
            className="inline-flex items-center gap-1.5 rounded-md py-2 text-sm font-semibold text-[#F7F3EC] underline decoration-[#F7F3EC]/45 underline-offset-4 transition-colors hover:text-[#FFD29D] hover:decoration-[#FFD29D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44] sm:text-base"
          >
            {heroContent.secondaryCta}
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
