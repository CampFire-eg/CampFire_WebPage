export type WaitlistRole = 'hiker' | 'organizer';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const heroContent = {
  eyebrow: 'Offline-first mobile app · Launching in South Sinai',
  headline: 'Explore off-grid. Come home safe.',
  subtitle:
    'An offline-first outdoor companion for Egypt & MENA—uniting zero-signal wilderness safety, trusted local guides, and protected camping gear in one calm place.',
  primaryCta: 'Join Early Access',
  secondaryCta: 'See how it works',
} as const;

export const factStripItems = [
  {
    id: 'signal',
    label: 'Works at 0% Signal',
    icon: 'wifi-off' as const,
  },
  {
    id: 'guides',
    label: 'Verified Local Guides',
    icon: 'shield-check' as const,
  },
  {
    id: 'gear',
    label: '72-Hour Gear Protection',
    icon: 'package-check' as const,
  },
] as const;

export const whoWeAreContent = {
  eyebrow: 'Who We Are',
  heading: 'Built for the quiet trails where bars disappear.',
  paragraphs: [
    'Egypt and the wider MENA region hold some of the most striking mountains, canyons, and deserts on earth—from the granite ridges of Saint Catherine to the silence of the White Desert. Yet the moment you step past the trailhead, the tools most hikers rely on stop working.',
    'Planning still happens inside buried WhatsApp threads. Routes vanish when signal drops. Buying a tent or sleeping bag secondhand means guessing whether it will hold up on a cold summit night.',
    'CAMPFIRE exists to close those gaps with warmth and craft. We are building an offline-first ecosystem designed around real local conditions—so solo explorers, weekend campers, and trusted mountain guides can focus on the trail ahead and make it home safe.',
  ],
  pillarsNote: [
    {
      title: 'Zero-signal reliability',
      detail: 'Lightweight trail caches and safety check-ins built for canyons and remote ridges.',
    },
    {
      title: 'Rooted in local knowledge',
      detail: 'Made alongside Egyptian hikers and Bedouin guides who actually know the terrain.',
    },
    {
      title: 'Honest by design',
      detail: 'Clear schedules, attendee-only reviews, and protected gear trades—no guesswork.',
    },
  ],
} as const;

export const whatWeDoContent = {
  eyebrow: 'What We Do',
  heading: 'Three essentials for going off-grid.',
  intro:
    'Everything you need before the trailhead, while the bars are gone, and after you return.',
  rows: {
    safety: {
      label: '01 · Safety & Navigation',
      title: 'Offline Safety & AI Trail Companion',
      description:
        'Carry South Sinai topographic maps in under 5 MB so routes stay crisp in airplane mode. Follow your live GPS backtrack path home if you drift off-trail, and set a server-backed Dead-Man Switch that alerts your trusted contact if you miss a check-in.',
      highlights: [
        'Cached topographic tiles sized for remote download (<5 MB)',
        'GPS breadcrumb backtracking with zero mobile data',
        'Automated Dead-Man Switch check-in safeguards',
      ],
    },
    trips: {
      label: '02 · Community & Guiding',
      title: 'Verified Guides & Organized Trips',
      description:
        'Replace scattered WhatsApp messages, forwarded voice notes, and unclear itineraries with structured departures led by verified local guides. Every trip shows honest terrain specs, a clear timeline, and reviews left only by hikers who actually attended.',
      highlights: [
        'Identity- and experience-verified local guides',
        'Attendee-only reviews you can genuinely trust',
        'Clear departure times, difficulty, and gear checklists',
      ],
    },
    gear: {
      label: '03 · Gear Marketplace',
      title: 'Trusted Outdoor Gear Marketplace',
      description:
        'Buy and sell tents, packs, boots, and camp stoves without worrying about hidden tears or vanished sellers. Every eligible purchase includes a 72-hour inspection window—your payment stays protected in escrow until you confirm the gear matches its listing.',
      highlights: [
        '72-hour hands-on inspection after delivery or meetup',
        'Escrow-protected payments held until confirmation',
        'Purpose-built specs for hiking, desert, and summit gear',
      ],
    },
  },
  organizerBanner: {
    heading: 'Lead trips or guide hikers? Join as a founding organizer — no more WhatsApp chaos.',
    cta: 'Apply as an Organizer',
  },
} as const;

export const whereWeStartContent = {
  eyebrow: 'Where We Start',
  heading: 'Growing ridge by ridge across the region.',
  regions: [
    {
      name: 'South Sinai',
      status: 'Launching First',
      primary: true,
      description:
        'Trail mapping, early safety beta, and our founding circle of guides around Saint Catherine and Dahab.',
    },
    {
      name: 'Across Egypt',
      status: 'Up Next',
      primary: false,
      description:
        'Expanding coverage to Wadi Degla, Fayoum, the Western Desert, and the Red Sea mountains.',
    },
    {
      name: 'MENA',
      status: 'Up Next',
      primary: false,
      description:
        'Bringing the same offline safety network and guide standard to Jordan, Oman, Morocco, and beyond.',
    },
  ],
} as const;

export const faqContent = {
  eyebrow: 'FAQ',
  heading: 'Common questions before we open the trail.',
  items: [
    {
      id: 'offline-signal',
      question: 'Do the maps and safety tools really work with zero mobile signal?',
      answer:
        'Yes. Before you lose reception, CAMPFIRE caches lightweight vector topographic routes (typically under 5 MB per hike) right on your phone. Your device’s built-in GPS continues recording your position and backtrack line even in airplane mode. For the Dead-Man Switch, you register your expected return time while online—if you do not check back in once the timer expires, our server automatically alerts your emergency contact.',
    },
    {
      id: 'pricing',
      question: 'Will CAMPFIRE be free to use?',
      answer:
        'Core offline safety tools—including trail access, GPS backtracking, and personal safety check-ins—are designed to stay accessible to explorers without a heavy paywall. We plan to sustain the platform through transparent booking and escrow-protection fees on organized trips and gear trades, alongside optional pro features for power hikers and trip organizers.',
    },
    {
      id: 'beta-launch',
      question: 'When is the South Sinai beta launching?',
      answer:
        'We are rolling out early access in small, deliberate waves starting with South Sinai hikers and a founding group of local guides and trip organizers. Joining the waitlist secures your spot in the first invite batch so we can gather real trail feedback before opening more regions across Egypt and MENA.',
    },
  ],
} as const;

export const waitlistContent = {
  eyebrow: 'Early Access',
  heading: 'Walk onto the trail with us first.',
  subtitle:
    'Whether you hike on weekends or lead expeditions across Sinai, leave your email to get our first South Sinai beta invite.',
  reassurance: 'No spam — just one invite when South Sinai beta opens.',
  roles: {
    hiker: 'Hiker / Explorer',
    organizer: 'Guide / Organizer',
  },
} as const;

export const footerContent = {
  tagline: 'Built for Egypt & MENA — Starting in South Sinai',
} as const;
