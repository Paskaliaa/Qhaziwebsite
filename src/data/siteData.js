import { placeholderImg } from '../utils/placeholder'

export const site = {
  name: 'Qhazi LTD',
  tagline: 'Preparing Kenyan students for the future of work.',
  url: 'https://qhazi.co.ke',
}

// Swap these `src` values for real files once assets are ready —
// dimensions follow the brief's asset spec so layouts won't shift.
export const logos = {
  headerLogo: placeholderImg({
    width: 200,
    height: 60,
    label: 'QHAZI',
    bg: 'transparent',
    fg: '#8C3A3A',
  }),
  footerLogo: placeholderImg({
    width: 160,
    height: 48,
    label: 'QHAZI',
    bg: 'transparent',
    fg: '#F6E6C2',
  }),
  careersLingo: placeholderImg({
    width: 240,
    height: 80,
    label: 'Careers Lingo',
    bg: '#F6E6C2',
    fg: '#6E2C2C',
  }),
  takeoff: placeholderImg({
    width: 240,
    height: 80,
    label: 'TakeOff',
    bg: '#F6E6C2',
    fg: '#6E2C2C',
  }),
  ogImage: placeholderImg({
    width: 1200,
    height: 630,
    label: 'Qhazi LTD',
    bg: '#8C3A3A',
    fg: '#FBF8F3',
  }),
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'TakeOff', to: '/takeoff' },
  { label: 'Contact', to: '/contact' },
]

export const externalNav = {
  label: 'Careers Lingo',
  href: 'https://careerslingo.com',
}

export const homeStats = [
  { number: '1,300+', label: 'Students reached' },
  { number: '2', label: 'Flagship programs' },
  { number: '123', label: 'Ideas turned into products' },
  { number: '20+', label: 'Workshops delivered' },
]

export const products = [
  {
    key: 'careers-lingo',
    name: 'Careers Lingo',
    logo: logos.careersLingo,
    description:
      'Helping Form 4 leavers navigate career choice and the university transition — through guided exploration, KUCCPS strategy, and a personalized assessment — so students choose paths that fit who they are.',
    buttonLabel: 'Visit Site',
    href: 'https://careerslingo.com',
    external: true,
  },
  {
    key: 'takeoff',
    name: 'TakeOff',
    logo: logos.takeoff,
    description:
      'An innovation and entrepreneurship program delivered inside Kenyan high schools — giving students hands-on experience building, pitching, and problem-solving before they ever leave the classroom.',
    buttonLabel: 'Learn More',
    href: '/takeoff',
    external: false,
  },
]

export const partners = [
  { name: 'Alliance High School' },
  { name: 'Samsung Electronics East Africa' },
  { name: 'Text Book Centre' },
  { name: 'I Choose Life Africa' },
  { name: 'Strathmore University (Macheo Program)' },
  { name: 'Challenge Aid' },
  { name: 'Rodgers Foundation' },
].map((p) => ({
  ...p,
  logo: placeholderImg({
    width: 160,
    height: 80,
    label: p.name,
    bg: '#FBF8F3',
    fg: '#6E2C2C',
    fontSize: 11,
  }),
}))

export const team = [
  {
    name: 'Sharleen Paskalia',
    role: 'Co-Founder',
    bio: 'Placeholder bio — add a short line on Sharleen’s background and focus at Qhazi.',
    photo: placeholderImg({
      width: 400,
      height: 400,
      label: 'Sharleen Paskalia',
      bg: '#F6E6C2',
      fg: '#6E2C2C',
      fontSize: 22,
    }),
  },
  {
    name: 'Vanessa Wambui',
    role: 'Co-Founder',
    bio: 'Placeholder bio — add a short line on Vanessa’s background and focus at Qhazi.',
    photo: placeholderImg({
      width: 400,
      height: 400,
      label: 'Vanessa Wambui',
      bg: '#F6E6C2',
      fg: '#6E2C2C',
      fontSize: 22,
    }),
  },
]

export const methodology = {
  takeoff: [
    {
      key: 'jua',
      swahili: 'Jua — "Know"',
      title: 'Innovation exposure',
      description:
        'Students are introduced to innovation and entrepreneurship through storytelling and real examples — answering the question "why can a student build?"',
    },
    {
      key: 'jaribu',
      swahili: 'Jaribu — "Try"',
      title: 'Idea to product',
      description:
        'Students turn their ideas into real products. The focus here is simple: can you build something that affects you and your community — not yet on business fundamentals.',
    },
    {
      key: 'jenga',
      swahili: 'Jenga — "Build"',
      title: 'Product to business',
      description:
        'Students revisit their product and explore what it would take to turn it into a real business or enterprise.',
    },
  ],
}

export const takeoffStats = [
  { number: '800+', label: 'Students reached' },
  { number: '2', label: 'Cohorts run' },
  { number: '123', label: 'Startup ideas turned into products' },
]

export const takeoffGallery = Array.from({ length: 8 }, (_, i) =>
  placeholderImg({
    width: 800,
    height: 600,
    label: `Pitch Festival Photo ${i + 1}`,
    bg: i % 2 === 0 ? '#F6E6C2' : '#EADFC8',
    fg: '#6E2C2C',
    fontSize: 20,
  })
)

export const contact = {
  intro:
    "Whether you're a school, an investor, or a partner organization — we'd love to hear from you.",
  emails: [
    { label: 'General inquiries', value: 'hello@qhazi.co.ke' },
    { label: 'School partnerships', value: 'schools@qhazi.co.ke' },
    { label: 'Press & investors', value: 'partners@qhazi.co.ke' },
  ],
  phone: '+254 700 000 000',
  location: 'Nairobi, Kenya',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/company/qhazi' },
    { label: 'Instagram', href: 'https://instagram.com/qhazi.ltd' },
    { label: 'X (Twitter)', href: 'https://x.com/qhaziltd' },
  ],
}
