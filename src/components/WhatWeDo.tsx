import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Compass,
  HardDriveDownload,
  Lock,
  Mountain,
  ShieldAlert,
  ShieldCheck,
  Star,
  WifiOff,
} from 'lucide-react';
import { whatWeDoContent } from '../data/content';

interface WhatWeDoProps {
  onApplyOrganizer: () => void;
}

function OfflineSafetyPreview() {
  return (
    <div
      aria-label="Preview of offline topographic trail map and Dead-Man Switch"
      className="mx-auto w-full max-w-md rounded-[2rem] bg-[#10211D] p-4 text-[#F7F3EC] shadow-xl shadow-[#10211D]/15 sm:p-5"
    >
      {/* Top status bar inside compact mobile preview */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C352F] px-3 py-1 text-xs font-semibold text-[#FFD29D]">
          <WifiOff className="h-3.5 w-3.5 text-[#E88B44]" aria-hidden="true" />
          0% Signal · Offline Ready
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F7F3EC]/70">
          <HardDriveDownload className="h-3.5 w-3.5 text-[#E88B44]" aria-hidden="true" />
          &lt;5 MB cached
        </span>
      </div>

      {/* Topographic map card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#162C27]">
        <svg
          viewBox="0 0 360 210"
          className="block h-auto w-full"
          role="img"
          aria-label="Offline South Sinai topographic trail map with GPS backtrack path"
        >
          <rect width="360" height="210" fill="#162C27" />

          {/* Subtle grid */}
          <g stroke="#F7F3EC" strokeOpacity="0.06" strokeWidth="1">
            <line x1="90" y1="0" x2="90" y2="210" />
            <line x1="180" y1="0" x2="180" y2="210" />
            <line x1="270" y1="0" x2="270" y2="210" />
            <line x1="0" y1="70" x2="360" y2="70" />
            <line x1="0" y1="140" x2="360" y2="140" />
          </g>

          {/* Topographic contour lines */}
          <g fill="none" stroke="#8FB0A4" strokeOpacity="0.28" strokeWidth="1.2">
            <path d="M-10 175 C55 150, 95 112, 165 104 C235 96, 285 62, 370 40" />
            <path d="M-10 198 C68 168, 122 132, 192 122 C262 112, 304 82, 370 68" />
            <path d="M25 218 C92 182, 152 152, 224 144 C282 138, 326 112, 370 100" />
            <path d="M-10 132 C42 98, 114 70, 178 62 C238 54, 288 30, 344 -10" />
            <ellipse cx="268" cy="64" rx="52" ry="26" transform="rotate(-14 268 64)" />
            <ellipse cx="268" cy="64" rx="30" ry="14" transform="rotate(-14 268 64)" />
          </g>

          {/* Planned ridge trail (subtle solid) */}
          <path
            d="M54 166 C94 146, 122 128, 158 118 C196 108, 224 88, 268 64"
            fill="none"
            stroke="#F7F3EC"
            strokeOpacity="0.25"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Recorded GPS backtrack path (dashed ember) */}
          <path
            d="M54 166 C94 146, 122 128, 158 118 C184 111, 200 100, 214 91"
            fill="none"
            stroke="#E88B44"
            strokeWidth="3.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />

          {/* Start trailhead pin */}
          <circle cx="54" cy="166" r="5" fill="#F7F3EC" />
          <circle cx="54" cy="166" r="9" fill="#F7F3EC" fillOpacity="0.16" />

          {/* Current GPS position */}
          <circle cx="214" cy="91" r="11" fill="#E88B44" fillOpacity="0.25" />
          <circle cx="214" cy="91" r="5.5" fill="#E88B44" stroke="#10211D" strokeWidth="2" />

          {/* Summit peak marker */}
          <path d="M268 56 L275 68 L261 68 Z" fill="#F7F3EC" />
        </svg>

        <div className="absolute left-3 top-3 rounded-lg bg-[#10211D]/90 px-2.5 py-1 text-[11px] font-medium text-[#F7F3EC]">
          St. Catherine Ridge · 2,285 m
        </div>
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#10211D]/90 px-2.5 py-1 text-[11px] font-medium text-[#FFD29D]">
          <Compass className="h-3 w-3 text-[#E88B44]" aria-hidden="true" />
          GPS Backtrack Active
        </div>
      </div>

      {/* Bottom Dead-Man Switch status */}
      <div className="mt-3.5 rounded-2xl bg-[#1A332D] p-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D96B27]/20 text-[#E88B44]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#F7F3EC]">Dead-Man Switch</p>
              <p className="mt-0.5 text-xs text-[#F7F3EC]/70">
                Next check-in due at <span className="font-semibold text-[#F7F3EC]">09:30</span>
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#244A40] px-2.5 py-1 text-[11px] font-semibold text-[#A8E0C4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5AD197]" aria-hidden="true" />
            Armed
          </span>
        </div>
        <p className="mt-2.5 border-t border-white/10 pt-2.5 text-[11px] leading-relaxed text-[#F7F3EC]/70">
          If missed, your last online route &amp; emergency note are automatically shared with your trusted contact.
        </p>
      </div>
    </div>
  );
}

function VerifiedTripPreview() {
  const schedule = [
    { time: '02:00', stop: 'Meet at Saint Catherine trailhead' },
    { time: '04:45', stop: 'Rest & tea at Elijah’s Basin ridge' },
    { time: '06:10', stop: 'Summit sunrise & guided descent' },
  ];

  return (
    <div
      aria-label="Preview of Mount Sinai verified guided trip card"
      className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-white text-[#1B2622] shadow-xl shadow-[#10211D]/8 ring-1 ring-[#1B2622]/8"
    >
      {/* Clean dusk header band */}
      <div
        className="px-5 py-5 text-[#F7F3EC] sm:px-6"
        style={{
          background: 'linear-gradient(135deg, #10211D 0%, #243D35 55%, #8C4A2A 100%)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
            <BadgeCheck className="h-3.5 w-3.5 text-[#FFD29D]" aria-hidden="true" />
            Verified Local Guide
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#10211D]/55 px-2.5 py-1 text-xs font-semibold text-[#FFD29D]">
            <Star className="h-3 w-3 fill-[#E88B44] text-[#E88B44]" aria-hidden="true" />
            Attendee-Verified
          </span>
        </div>

        <h4 className="mt-4 font-display text-xl font-semibold leading-snug text-white sm:text-[1.375rem]">
          Mount Sinai (Jabal Musa) — Sunrise Hike
        </h4>
        <p className="mt-1 text-xs font-medium text-[#F7F3EC]/80">
          Saint Catherine, South Sinai · Small Group Departure
        </p>
      </div>

      {/* Trip metadata */}
      <div className="px-5 py-5 sm:px-6">
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F7F3EC] p-3 text-center">
          <div>
            <p className="text-[11px] font-medium text-[#5C6660]">Difficulty</p>
            <p className="mt-0.5 text-sm font-semibold text-[#1B2622]">Moderate</p>
          </div>
          <div className="border-x border-[#1B2622]/10">
            <p className="text-[11px] font-medium text-[#5C6660]">Distance</p>
            <p className="mt-0.5 text-sm font-semibold text-[#1B2622]">11.2 km</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-[#5C6660]">Elevation</p>
            <p className="mt-0.5 text-sm font-semibold text-[#1B2622]">+735 m</p>
          </div>
        </div>

        {/* Structured itinerary replacing WhatsApp chaos */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6660]">
              Structured Schedule
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C6660]">
              <Clock className="h-3 w-3 text-[#D96B27]" aria-hidden="true" />
              All times local
            </span>
          </div>

          <ol className="mt-3 space-y-2.5">
            {schedule.map((item) => (
              <li
                key={item.time}
                className="flex items-center gap-3 text-sm text-[#1B2622]"
              >
                <span className="w-12 shrink-0 rounded-md bg-[#EFE8DC] px-2 py-0.5 text-center font-mono text-xs font-semibold text-[#10211D]">
                  {item.time}
                </span>
                <span className="text-[#1B2622]/85">{item.stop}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#1B2622]/10 pt-4 text-xs text-[#5C6660]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1B2622]">
            <Mountain className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
            Offline GPX route included
          </span>
          <span className="font-medium text-[#5C6660]">No group-chat chasing</span>
        </div>
      </div>
    </div>
  );
}

function GearMarketplacePreview() {
  return (
    <div
      aria-label="Preview of outdoor gear listing with 72-hour inspection escrow protection"
      className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-white text-[#1B2622] shadow-xl shadow-[#10211D]/8 ring-1 ring-[#1B2622]/8"
    >
      {/* Minimalist illustrated gear photo area */}
      <div className="relative bg-[#EFE8DC] px-6 pb-4 pt-6">
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#1B2622] shadow-xs">
          Like New · Tested
        </span>

        <svg
          viewBox="0 0 320 140"
          className="mx-auto block h-auto w-full max-w-[260px]"
          role="img"
          aria-label="2-person alpine tent illustration"
        >
          {/* Soft ground shadow */}
          <ellipse cx="160" cy="118" rx="112" ry="12" fill="#1B2622" opacity="0.1" />
          {/* Distant ridge silhouette */}
          <path d="M24 114 L82 68 L138 114 Z" fill="#D9CFC0" />
          <path d="M188 114 L244 62 L298 114 Z" fill="#D9CFC0" />
          {/* Alpine tent main body */}
          <path
            d="M78 116 C92 66, 128 36, 160 32 C192 36, 228 66, 242 116 Z"
            fill="#D96B27"
          />
          {/* Side panel shade */}
          <path
            d="M160 32 C192 36, 228 66, 242 116 L186 116 C180 78, 170 48, 160 32 Z"
            fill="#B8561C"
          />
          {/* Tent door opening */}
          <path d="M126 116 L158 56 L186 116 Z" fill="#10211D" />
          <path d="M142 116 L158 76 L174 116 Z" fill="#234139" />
          {/* Guy lines */}
          <line x1="88" y1="90" x2="54" y2="118" stroke="#5C6660" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="232" y1="90" x2="266" y2="118" stroke="#5C6660" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="54" cy="118" r="2.5" fill="#10211D" />
          <circle cx="266" cy="118" r="2.5" fill="#10211D" />
        </svg>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#5C6660]">Shelter · 3-Season · 2.1 kg</p>
            <h4 className="mt-1 font-display text-xl font-semibold text-[#1B2622]">
              2-Person Alpine Tent
            </h4>
          </div>
          <span className="shrink-0 rounded-lg bg-[#F7F3EC] px-3 py-1.5 text-sm font-bold text-[#10211D]">
            EGP 6,400
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#5C6660]">
          Aluminum poles, seam-sealed rainfly, full footprint included. Ready for cold Sinai ridge nights.
        </p>

        {/* Highlighted 72-Hour Inspection Escrow Badge */}
        <div className="mt-5 rounded-2xl border border-[#10211D]/12 bg-[#F7F3EC] p-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10211D] text-[#E88B44]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#10211D]">
                72-Hour Inspection Window · Escrow Protected
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6660]">
                Your payment is held safely until you pitch, inspect, and confirm condition within 72 hours.
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 border-t border-[#1B2622]/10 pt-2.5 text-[11px] font-medium text-[#10211D]">
            <Lock className="h-3 w-3 text-[#D96B27]" aria-hidden="true" />
            Funds released only after buyer approval
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhatWeDo({ onApplyOrganizer }: WhatWeDoProps) {
  const { rows, organizerBanner } = whatWeDoContent;

  return (
    <section
      id="what-we-do"
      className="bg-[#F7F3EC] pb-20 pt-4 sm:pb-28 sm:pt-8 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-t border-[#1B2622]/10 pt-16 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D96B27]">
            {whatWeDoContent.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#1B2622] sm:text-4xl lg:text-[2.75rem]">
            {whatWeDoContent.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C6660] sm:text-lg">
            {whatWeDoContent.intro}
          </p>
        </div>

        {/* 3 alternating borderless editorial rows */}
        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {/* Row 1 — Copy left, Preview right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D96B27]">
                {rows.safety.label}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#1B2622] sm:text-3xl">
                {rows.safety.title}
              </h3>
              <p className="mt-4 text-base leading-[1.75] text-[#5C6660]">
                {rows.safety.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {rows.safety.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2622]/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <OfflineSafetyPreview />
            </div>
          </div>

          {/* Row 2 — Preview left on desktop, Copy right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <VerifiedTripPreview />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D96B27]">
                {rows.trips.label}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#1B2622] sm:text-3xl">
                {rows.trips.title}
              </h3>
              <p className="mt-4 text-base leading-[1.75] text-[#5C6660]">
                {rows.trips.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {rows.trips.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2622]/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Row 3 — Copy left, Preview right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D96B27]">
                {rows.gear.label}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#1B2622] sm:text-3xl">
                {rows.gear.title}
              </h3>
              <p className="mt-4 text-base leading-[1.75] text-[#5C6660]">
                {rows.gear.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {rows.gear.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2622]/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <GearMarketplacePreview />
            </div>
          </div>
        </div>

        {/* Calm Organizer Callout Banner */}
        <div className="mt-20 rounded-3xl bg-[#EFE8DC] px-6 py-8 sm:mt-24 sm:px-10 sm:py-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <p className="max-w-2xl font-display text-xl font-medium leading-snug text-[#1B2622] sm:text-2xl">
              {organizerBanner.heading}
            </p>
            <button
              type="button"
              onClick={onApplyOrganizer}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#10211D] px-6 py-3 text-sm font-semibold text-[#F7F3EC] transition-colors hover:bg-[#D96B27] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFE8DC] focus-visible:ring-[#D96B27]"
            >
              {organizerBanner.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
