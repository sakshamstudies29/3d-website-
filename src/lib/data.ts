export const NAV_ITEMS = [
  { label: 'SERVICES', href: '/services' },
  { label: 'SOLUTIONS', href: '/solutions' },
  { label: 'PORTFOLIO', href: '/portfolio' },
  { label: 'COMPANY', href: '/company' },
  { label: 'CONTACT', href: '/contact' },
] as const;

export const CONTACT = {
  phone: '+91 75249 79551',
  phoneHref: 'tel:+917524979551',
  phoneShort: '7524979551',
  web: 'www.kadslabs.com',
  webHref: 'https://www.kadslabs.com',
  email: 'founderskadslabs@gmail.com',
  emailHref: 'mailto:founderskadslabs@gmail.com',
  location: 'Tarkulwa, Deoria',
  locationFull: 'Tarkulwa, Deoria, Uttar Pradesh, India — 274408',
  whatsapp: 'https://wa.me/917524979551',
  msme: 'UDYAM-UP-21-0061122',
};

export const SOCIALS = [
  { name: 'Facebook', href: 'https://facebook.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'YouTube', href: 'https://youtube.com' },
] as const;

export const SERVICES = [
  {
    slug: 'web-development',
    title: 'Web Development',
    short: 'Modern, responsive & high-performance websites that convert.',
    body: 'We craft blazing-fast marketing sites, product platforms, and complex web apps with cinematic interfaces and conversion-first architecture.',
    points: ['Next-gen React & TypeScript stacks', 'Performance budgets under 1s LCP', 'SEO, analytics, and CMS ready', 'Design systems that scale'],
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile App Development',
    short: 'Custom mobile apps for iOS & Android that users love.',
    body: 'Native-quality experiences for iOS and Android — from MVP to millions of users — with motion, offline-first design, and polished product craft.',
    points: ['iOS, Android & cross-platform', 'Product strategy to App Store launch', 'Secure auth and payments', 'Analytics-driven iteration'],
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    short: 'Intelligent automation and AI solutions to streamline and scale.',
    body: 'We embed applied AI into real workflows — copilots, document intelligence, agents, and automations that cut cost and unlock new products.',
    points: ['Custom LLM applications', 'Workflow & RPA automation', 'Data pipelines and RAG', 'Human-in-the-loop systems'],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short: 'Data-driven strategies to grow your brand and reach.',
    body: 'Full-funnel growth programs that pair brand storytelling with performance media, content engines, and conversion science.',
    points: ['Brand & campaign systems', 'Paid media and SEO', 'Content and social engines', 'CRO and lifecycle'],
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    short: 'Scalable, secure, and reliable cloud infrastructure.',
    body: 'Cloud-native platforms built for elasticity, observability, and cost control — from first deploy to multi-region production.',
    points: ['AWS, GCP & Azure', 'Kubernetes & serverless', 'DevOps and platform engineering', 'FinOps and reliability'],
  },
  {
    slug: 'cyber-security',
    title: 'Cyber Security',
    short: 'Protect your business with advanced security solutions.',
    body: 'Defense-in-depth for modern stacks: identity, application security, monitoring, and incident readiness without slowing the product.',
    points: ['AppSec and pentesting', 'Zero-trust identity', 'SOC-ready monitoring', 'Compliance programs'],
  },
];

export const SOLUTIONS = [
  {
    title: 'Web Development',
    short: 'Modern, responsive & high-performance websites that convert.',
    detail:
      'From brand sites to multi-tenant SaaS, we design and engineer interfaces that feel inevitable — fast, accessible, and built to convert.',
  },
  {
    title: 'Mobile App Development',
    short: 'Custom mobile apps for iOS & Android that users love.',
    detail:
      'We ship products people keep. Motion, haptics, offline states, and ruthless attention to the last 5% that makes an app feel native.',
  },
  {
    title: 'AI & Automation',
    short: 'Intelligent automation and AI solutions to streamline and scale.',
    detail:
      'Applied intelligence, not slideware. We wire models into operations so teams ship more, support less, and invent new revenue lines.',
  },
  {
    title: 'Digital Marketing',
    short: 'Data-driven strategies to grow your brand and reach.',
    detail:
      'Creative that performs. We build the brand system, the content engine, and the measurement layer that turns attention into pipeline.',
  },
];

export const TECHNOLOGIES = [
  {
    title: 'Cloud Solutions',
    short: 'Scalable, secure, and reliable cloud infrastructure.',
  },
  {
    title: 'AI & Data',
    short: 'Turn data into insights and accelerate innovation with AI.',
  },
  {
    title: 'Cyber Security',
    short: 'Protect your business with advanced security solutions.',
  },
  {
    title: 'IT Consulting',
    short: 'Strategic guidance to help you grow and transform.',
  },
];

export const STATS = [
  { value: '500+', label: 'Projects' },
  { value: '150+', label: 'Clients' },
  { value: '98%', label: 'Success Rate' },
];

export const PROCESS = [
  { n: '01', title: 'Discover', body: 'We map the market, the product, and the constraints — then lock a north star.' },
  { n: '02', title: 'Design', body: 'Systems, motion, and prototypes that make the idea feel real before a line of prod code.' },
  { n: '03', title: 'Build', body: 'Senior engineering. Tight loops. Observability from day one. No black boxes.' },
  { n: '04', title: 'Launch', body: 'Hardening, rollout, enablement, and the launch theater your brand deserves.' },
  { n: '05', title: 'Scale', body: 'We stay on as the growth engine — new surfaces, new markets, new intelligence.' },
];

export const PROJECTS = [
  {
    id: 'nebula',
    title: 'NEBULA COMMERCE',
    category: 'WEB',
    tag: 'E-COMMERCE PLATFORM',
    year: '2024',
    summary: 'A high-conversion commerce system for a global streetwear house — 3.2× checkout lift.',
    image: '/images/city.jpg',
    accent: 'from-cyan-400/30 via-teal-500/10 to-transparent',
    glow: '#00E5E5',
  },
  {
    id: 'aether',
    title: 'AETHER BANK',
    category: 'MOBILE',
    tag: 'FINTECH APP',
    year: '2024',
    summary: 'A premium mobile bank with biometric vaults and cinematic money movement.',
    image: '/images/tech-cube.jpg',
    accent: 'from-sky-400/30 via-indigo-500/10 to-transparent',
    glow: '#38BDF8',
  },
  {
    id: 'sentinel',
    title: 'SENTINEL SHIELD',
    category: 'SECURITY',
    tag: 'SOC DASHBOARD',
    year: '2023',
    summary: 'Real-time threat intelligence surface used by a Fortune 200 security team.',
    image: '/images/city.jpg',
    accent: 'from-emerald-400/30 via-cyan-500/10 to-transparent',
    glow: '#34D399',
  },
  {
    id: 'nimbus',
    title: 'NIMBUS GRID',
    category: 'CLOUD',
    tag: 'CLOUD PLATFORM',
    year: '2024',
    summary: 'Multi-cloud control plane that cut infrastructure spend 37% in two quarters.',
    image: '/images/tech-cube.jpg',
    accent: 'from-blue-400/25 via-cyan-500/10 to-transparent',
    glow: '#60A5FA',
  },
  {
    id: 'cortex',
    title: 'CORTEX PILOT',
    category: 'AI',
    tag: 'AI AUTOMATION',
    year: '2025',
    summary: 'An operations copilot that resolved 64% of Tier-1 tickets without a human.',
    image: '/images/tech-cube.jpg',
    accent: 'from-fuchsia-400/20 via-cyan-400/15 to-transparent',
    glow: '#E879F9',
  },
  {
    id: 'pulse',
    title: 'PULSE ENGINE',
    category: 'MARKETING',
    tag: 'GROWTH SYSTEM',
    year: '2023',
    summary: 'Brand + performance system that 4×’d qualified pipeline in nine months.',
    image: '/images/city.jpg',
    accent: 'from-amber-300/20 via-teal-400/15 to-transparent',
    glow: '#FBBF24',
  },
];

export const LEADERS = [
  {
    name: 'Shivam Gupta',
    role: 'Founder & CEO',
    badge: 'FOUNDER & CEO',
    org: 'KADS LABS',
    second: 'Head of Technology (CTO)',
    secondOrg: 'KADS TECHNOLOGIES',
    bio: 'Visionary leader and technology enthusiast with a passion for building innovative digital solutions that empower businesses.',
    image: '/images/leader-shivam.jpg',
    linkedin: 'https://linkedin.com',
    accent: '#00E5E5',
  },
  {
    name: 'Ayush Jaiswal',
    role: 'Co-Founder & Director',
    badge: 'CO-FOUNDER & DIRECTOR',
    org: 'KADS LABS',
    second: 'Chief Marketing Officer (CMO)',
    secondOrg: 'KADS MEDIA',
    bio: 'Marketing strategist and growth architect focused on branding, digital marketing, and business expansion.',
    image: '/images/leader-ayush.jpg',
    linkedin: 'https://linkedin.com',
    accent: '#A78BFA',
  },
  {
    name: 'Sudheer Maddheshiya',
    role: 'Co-Founder & Director',
    badge: 'CO-FOUNDER & DIRECTOR',
    org: 'KADS LABS',
    second: 'Chief Administrative Officer (CAO)',
    secondOrg: 'KADS MEDIA',
    bio: 'Operations expert ensuring seamless administration, team coordination, and business operations excellence.',
    image: '/images/leader-sudheer.jpg',
    linkedin: 'https://linkedin.com',
    accent: '#38BDF8',
  },
];

export const FAQS = [
  {
    q: 'What services does KADS LABS offer?',
    a: 'KADS LABS operates through three divisions: KADS LABS (enterprise software and digital products), KADS MEDIA (digital marketing, branding, and advertising), and KADS TECHNOLOGIES (website, mobile app, and AI development). Together, we provide end-to-end technology and marketing solutions.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Most product engagements land between 6 and 16 weeks for an MVP, then continue in focused sprints. Brand and growth programs start delivering in the first 30 days. We lock a timeline in discovery so there are no surprises.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We partner with startups and enterprises across India, the US, the UK, the Middle East, and APAC — with overlapping hours and a single English-speaking delivery bench.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'React, TypeScript, Node, Python, React Native, Flutter, AWS, GCP, Azure, Kubernetes, and applied AI (RAG, agents, automation). We pick the stack that serves the product, not the other way around.',
  },
  {
    q: 'Can you help with both development and marketing?',
    a: 'That is the point of the three-division model. One team can design the product, ship it, and then grow it — brand, media, content, and conversion — without handing you off.',
  },
  {
    q: 'What is your pricing model?',
    a: 'Fixed-scope sprints for defined products, retainers for growth and platform work, and discovery-first quotes so you see the math before we start. Typical first engagements begin at $25k.',
  },
  {
    q: 'Do you provide ongoing support and maintenance?',
    a: 'Yes. Every launch can move onto a care plan: monitoring, security, iteration, and a named owner who already knows the codebase.',
  },
  {
    q: 'How do I get started with KADS LABS?',
    a: 'Send a note through the contact form, WhatsApp, or email. We reply within 24 hours, run a short discovery, and return a clear plan, timeline, and investment.',
  },
];

export const VALUES = [
  { title: 'INNOVATE', body: 'We chase the idea that should not exist yet — then make it inevitable.' },
  { title: 'BUILD', body: 'Craft over theater. We ship systems that hold under real load and real users.' },
  { title: 'SCALE', body: 'Every decision is a growth decision. Architecture, brand, and go-to-market as one.' },
  { title: 'INTEGRITY', body: 'Clear scopes, honest timelines, and work we will put our name on.' },
];

export const TEAM = [
  { role: 'PRODUCT', name: 'Strategy & Discovery' },
  { role: 'DESIGN', name: 'Brand, UX & Motion' },
  { role: 'ENGINEERING', name: 'Web, Mobile & Cloud' },
  { role: 'INTELLIGENCE', name: 'AI, Data & Automation' },
  { role: 'GROWTH', name: 'Media, Content & CRO' },
  { role: 'SECURITY', name: 'AppSec & Compliance' },
];
