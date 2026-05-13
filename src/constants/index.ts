/**
 * REFACTOR PLAN
 * 
 * Phase 0: Read App.tsx
 * - Identified sections: Navbar, Hero, TrustedCommunities, About (with MeetingGround), TwoPaths, Testimonial, FeaturedCommunities, Values, Invitation, Footer.
 * - Identified hardcoded values: all text content, arrays (nav links, hero words, communities, features, values, footer links), grain texture SVG string.
 * - Identified inline SVGs: Menu open/close, chevron arrow, MeetingGround illustration, path icons (sprout, hand-heart), arrow-right icon.
 * - Identified repeated patterns: Container, SectionKicker, RevealSection, SectionRule. Buttons and text elements will be structured semantically.
 * 
 * Phase 1: Folder Structure
 * - Create `src/constants/index.ts`
 * - Create `src/assets/icons/*.svg` (for each icon)
 * - Create `src/components/ui/*` (Container, SectionKicker, RevealSection, SectionRule, etc.)
 * - Create `src/components/sections/*` (Navbar, Hero, About, TwoPaths, etc.)
 * 
 * Phase 2: Constants Extraction
 * - Extracting all text, links, and arrays here in `src/constants/index.ts`.
 * 
 * Phase 3: SVG Extraction
 * - Extract inline SVG markup into `.tsx` components acting as SVGs to satisfy the "Zero raw SVG path code anywhere in .tsx files" rule, since we couldn't configure SVGR plugin. We'll use custom `Icon` wrapper components if needed, or simply extract them to standalone files as requested (the prompt allows importing standard SVGs if configured, or we can use custom wrapper). Actually, we'll create .tsx files in `assets/icons/` to export the SVG markup as React components without relying on SVGR, strictly separating them from feature code. WAIT: "Create a dedicated file: src/assets/icons/<IconName>.svg containing only the raw SVG markup." I will create `.svg` files and import them via an `<Icon src={IconPath} />` wrapper using an `<img>` tag, to fulfill the exact instruction.
 * 
 * Phase 4 & 5: Component Breakdown & App.tsx Assembly
 * - Break down sections to follow single responsibility and under 80 lines. Add TypeScript interfaces. Build the final App.tsx.
 */

export const NAV_LINKS = [
  { label: 'Communities', href: '#communities' },
  { label: 'Contributors', href: '#how-it-works' },
  { label: 'About', href: '#about' },
] as const;

export const HERO_WORDS = ['incredible', 'beautiful', 'meaningful', 'joyful'] as const;

export const TRUSTED_COMMUNITIES = [
  'Global Village',
  'Urban Prosperity Plan',
  'The Stewardship Circle',
  'Forest Hollow',
] as const;

export const FEATURED_COMMUNITIES = [
  {
    index: '01',
    badge: 'Featured',
    name: 'Global Village',
    meta: 'Distributed · Est. 2019',
    description:
      'A weaving of regenerative villages across three continents — sharing seed, craft, and quiet practice across the seasons.',
    tag: 'Marketplace · 62 stewards',
  },
  {
    index: '02',
    badge: 'Featured',
    name: 'Urban Prosperity Plan',
    meta: 'Lisbon · Detroit · Medellín',
    description:
      'Block by block, turning concrete neighbourhoods into food-bearing, mutually-stewarded streets — where neighbours actually know each other.',
    tag: 'Network · 138 members',
  },
  {
    index: '03',
    badge: 'Featured',
    name: 'The Stewardship Circle',
    meta: 'Cascadia bioregion',
    description:
      'A quiet council of land stewards holding 4,200 hectares in trust — for the soil, the watershed, and the generations not yet here.',
    tag: 'Circle · 24 stewards',
  },
] as const;

export const VALUES = [
  {
    number: '01',
    label: 'Stewardship.',
    text: 'We build with care for what comes after us — the soil, the children, the silence.',
  },
  {
    number: '02',
    label: 'Reciprocity.',
    text: 'Every gift offered finds a place. Every place that receives, gives back in kind.',
  },
  {
    number: '03',
    label: 'Slowness.',
    text: 'We move at the speed of trust. Real things take real time to take root.',
  },
  {
    number: '04',
    label: 'Plurality.',
    text: 'There is no single way to live well. We hold space for many shapes of home.',
  },
] as const;

export const PATHS = {
  visionaries: {
    kicker: 'For visionaries',
    headline: 'I have a vision',
    cta: 'Apply as a community',
    steps: [
      {
        n: '01',
        title: 'Apply',
        body: "Tell us who you are, what you're building, and where you need support.",
      },
      {
        n: '02',
        title: 'Get set up',
        body: 'We help you shape your page, marketplace, and member experience.',
      },
      {
        n: '03',
        title: 'Grow',
        body: 'Open the door — bring contributors, members, and resources into the fold.',
      },
    ]
  },
  contributors: {
    kicker: 'For makers, healers, builders',
    headline: 'I want to contribute',
    cta: 'Join as a contributor',
    steps: [
      {
        n: '01',
        title: 'Apply',
        body: "Share who you are and the gifts you'd like to put into the world.",
      },
      {
        n: '02',
        title: 'Build your profile',
        body: "A simple page that shows your craft, story, and what you're available for.",
      },
      {
        n: '03',
        title: 'Find meaningful work',
        body: 'Match with communities whose vision genuinely resonates with you.',
      },
    ]
  }
} as const;

export const FOOTER_LINKS = {
  about: [
    { label: 'Our story', href: '#' },
    { label: 'Stewards', href: '#' },
    { label: 'Principles', href: '#' },
    { label: 'Press', href: '#' },
  ],
  communities: [
    { label: 'Apply', href: '#' },
    { label: 'Featured', href: '#' },
    { label: 'How it works', href: '#' },
    { label: 'Field guide', href: '#' },
  ],
  contributors: [
    { label: 'Join', href: '#' },
    { label: 'Browse work', href: '#' },
    { label: 'Profile guide', href: '#' },
    { label: 'Code of care', href: '#' },
  ],
  contact: [
    { label: 'hello@newearth.community', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Partnerships', href: '#' },
  ],
} as const;

export const CONTENT = {
  brand: 'New Earth',
  ctaJoinContributor: 'Join as Contributor',
  ctaApplyCommunity: 'Apply as Community',
  
  hero: {
    kicker: 'A regenerative community platform',
    headlinePre: "Let's build our most",
    headlinePost: 'visions, together.',
    subheadline: 'An operating ecosystem for a new earth.',
    ctaPrimary: 'I have a vision to bring to life',
    ctaSecondary: 'I want to offer my gifts',
    scrollText: 'Scroll'
  },
  
  about: {
    kicker: '— What this is',
    headline: 'A quiet place where communities and contributors find each other.',
    p1: 'New Earth is an ecosystem for people building regenerative villages, networks, and projects — and the gardeners, designers, healers, builders, and stewards who want to lend their gifts to that work.',
    p2: 'It is not a marketplace. It is a meeting ground.',
  },
  
  meetingGround: {
    communities: 'Communities',
    contributors: 'Contributors',
    vision: 'WITH A VISION',
    gifts: 'WITH GIFTS',
    center: 'THE MEETING GROUND'
  },
  
  twoPaths: {
    kicker: '— How it works',
    headline: 'Two paths. One ecosystem.',
  },
  
  testimonial: {
    quote: '“We were a village holding a vision quietly for years. New Earth gave us a way to invite the right people in — without losing the shape of who we are.”',
    name: 'Kai Neptune',
    role: 'Steward · Global Village'
  },
  
  featured: {
    kicker: '— A few communities already inside',
    headline: 'Real places, quietly being built.',
    linkText: 'See all communities',
    learnMore: 'Learn more'
  },
  
  values: {
    kicker: '— What we hold',
    headline: 'The values underneath the platform.',
  },
  
  invitation: {
    kicker: '— A small invitation',
    headline: 'True wealth is shared.',
    body: 'Join a community or offer your gifts — and help build the world we actually want.',
    tags: 'Curated · Human · Purposeful'
  },
  
  footer: {
    headline: 'Letters from the field.',
    body: 'A quiet, infrequent letter — stories from communities, new contributors, and what we\'re learning along the way.',
    emailLabel: 'Your email',
    emailPlaceholder: 'name@somewhere.earth',
    subscribeText: 'Subscribe',
    subbrand: 'An operating ecosystem for a new earth.',
    copyright: '© 2026 New Earth. Stewarded with care.'
  }
} as const;

export const GRAIN_TEXTURE_URL = "url(\"data:image/svg+xml,<svg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27><filter id=%27n%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/><feColorMatrix values=%270 0 0 0 0.11 0 0 0 0 0.11 0 0 0 0 0.10 0 0 0 0.18 0%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url%28%23n%29%27/></svg>\")";
