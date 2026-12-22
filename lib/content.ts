/**
 * Content database — every entry below is sourced from arjunaadhith.com
 * (bundle text, project assets and case-study slides). Nothing is invented.
 */

export const profile = {
  name: 'Arjun Aadhith',
  firstName: 'Arjun',
  heroName: 'Arjun Aadhith',
  role: 'Creative Designer.',
  focusLead: 'Designing experiences through',
  keywords: ['UI/UX Design', 'Product Design', 'Visual Design', 'Illustration'],
  location: 'Chennai, Tamil Nadu, India',
  email: 'arjunaadhith.designer@gmail.com',
  phone: '+91 7904161008',
  resume: '/media/about/resume.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arjunaadhith5/', handle: 'arjunaadhith5' },
    { label: 'Behance', href: 'https://www.behance.net/arjunaadhith', handle: 'arjunaadhith' },
    { label: 'GitHub', href: 'https://github.com/ArjunAadhith', handle: 'ArjunAadhith' },
    { label: 'Resume', href: '/media/about/resume.pdf', handle: 'PDF' },
  ],
};

export type Chip = { label: string; src: string; kind?: 'image' | 'video'; objectPosition?: string; context?: string };

/** About copy balanced so every line starts with words and inline chips stagger cleanly mid-line like suho.studio. */
export const about = {
  leadWords: ['Hi,', 'nice', 'to', 'meet', 'you.', "I'm"],
  feature: {
    label: 'Arjun Aadhith — Click to view',
    src: '/media/about/arjun-feature.jpg?v=2',
    objectPosition: '50% 20%',
  } as Chip,
  segments: [
    {
      text: 'I got into design and code building thoughtful digital products',
      chip: {
        label: 'Designer & developer',
        src: '/media/about/about.webp',
        objectPosition: '50% 26%',
        context: 'Multi-disciplinary designer & developer — bridging design systems and code.',
      },
    },
    {
      text: 'and ended up falling in love with visual craft',
      chip: {
        label: 'Control Center UI',
        src: '/media/about/chip-control.webp',
        objectPosition: '50% 50%',
        context: 'Control Center UI — Glassmorphism mobile interface exploration.',
      },
    },
    {
      text: 'These days I turn bold ideas into clear systems',
      chip: {
        label: 'Music Player UI',
        src: '/media/about/chip-music.webp',
        objectPosition: '50% 50%',
        context: 'Immersive Music Player UI — high-contrast mobile product concept.',
      },
    },
    {
      text: 'across UI/UX and web',
      chip: {
        label: 'Digital Illustration',
        src: '/media/ill/i6.webp',
        objectPosition: '50% 26%',
        context: 'Stylized digital portrait illustration — visual craft and color study.',
      },
    },
  ] as { text: string; chip: Chip }[],
};

/** Full verified About Me page data sourced verbatim from arjunaadhith.com (.ma-page) & Resume PDF. */
export const aboutPage = {
  eyebrow: 'About Me & My Interests',
  headline: 'Designing experiences',
  headlineItalic: 'that feel right.',
  featureImage: '/media/about/arjun-feature.jpg?v=2',
  portraitImage: '/media/about/about.webp',
  bio: [
    "I'm Arjun Aadhith, a multi-disciplinary designer and developer crafting thoughtful digital experiences across products, creative websites, and scalable systems.",
    'My work sits at the intersection of design and technology — where aesthetics meet usability and ideas transform into functional realities. I specialize in UI/UX design, graphic design, product design, visual design, illustration, and branding.',
  ],
  laptopImage: '/media/about/laptop.webp',
  experiences: [
    {
      company: 'Aspira Design',
      role: 'Creative Designer',
      type: 'Internship',
      period: 'June – Sep 2026',
      logo: '/media/logos/aspira.webp',
      description:
        'Designed creative posters, memes and web interfaces with a focus on UI/UX. Performed UX research and wireframing to improve usability and create impactful digital experiences.',
      tags: ['UI/UX', 'Social Media Design', 'Poster Design', 'Visual Design', 'Usability Testing', 'Web Design'],
    },
    {
      company: 'Duhzine IT Solutions',
      role: 'UI/UX Designer',
      type: 'Internship',
      period: 'May – Aug 2026',
      logo: '/media/logos/duhzine.webp',
      description:
        'Worked on real-world client projects, focusing primarily on website design and user-centered experiences. Conducted UX research, analyzed user needs, created intuitive interfaces, and applied UX principles to deliver functional, engaging, and visually refined digital experiences.',
      tags: ['UI/UX', 'Web Design', 'Prototyping', 'Design Systems', 'User Research', 'Interaction Design'],
    },
    {
      company: 'Error Makes Clever',
      role: 'UI/UX Designer',
      type: 'Internship',
      period: 'March – April 2026',
      logo: '/media/logos/emc.webp',
      description:
        'Designed intuitive and visually engaging user interfaces for web platforms, focusing on enhancing usability and user experience. Revamped existing websites by transforming complex user flows into seamless, user-centered designs, supported by user behavior analysis and UX research.',
      tags: ['Figma', 'UI/UX', 'Web Design', 'User Behavior Analysis', 'Usability Testing'],
    },
    {
      company: 'ZOHO Corporation',
      role: 'UI/UX & Visual Designer',
      type: 'Internship',
      period: 'Jul – Dec 2025',
      logo: '/media/logos/zoho.webp',
      description:
        "Designed intuitive user interfaces and cohesive visual experiences for Zoho's enterprise product suite. Delivered 50+ design projects including website interfaces, landing pages, brand assets, and digital designs in close collaboration with product and engineering teams.",
      tags: ['Figma', 'Nila', 'UI/UX', 'Design Systems', 'Visual Design'],
    },
    {
      company: 'Unified Mentors',
      role: 'Full Stack Web Development',
      type: 'Internship',
      period: 'Feb – May 2025',
      logo: '/media/logos/unified.svg',
      description:
        'Built and shipped full-stack web applications using the MERN stack. Architected responsive front-end experiences and robust back-end services, from database design to deployment.',
      tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    },
    {
      company: 'GB Tech Corp',
      role: 'Java Full Stack Development',
      type: 'Internship',
      period: 'Feb – Mar 2025',
      logo: '/media/logos/gbtech.webp',
      description:
        'Developed enterprise-grade Java applications using Spring Boot and Angular within an agile team. Delivered RESTful APIs, database schemas, and front-end modules at production quality.',
      tags: ['Java', 'Spring Boot', 'MySQL', 'Angular'],
    },
    {
      company: 'National Small Industries Corporation (NSIC)',
      role: 'Frontend Web Development',
      type: 'Internship',
      period: 'Feb – Mar 2024',
      logo: '/media/logos/nsic.webp',
      description:
        'Engineered responsive, accessible web interfaces for national digital initiatives. Delivered cross-browser compatible, performance-optimised code adhering to government-grade accessibility standards.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    },
  ],
  education: [
    {
      degreeLines: ['Bachelor of Engineering (B.E)', 'Computer Science &', 'Engineering'],
      school: 'Karpaga Vinayaga College, Chennai',
      period: 'Nov 2022 – May 2026',
      score: 'CGPA: 7.92',
    },
    {
      degreeLines: ['Higher Secondary Education', 'Computer Science'],
      school: 'Shanthi Nikethan Matric, Perambalur',
      period: 'June 2021 – May 2022',
      score: 'Grade: 82.6',
    },
  ],
  skills: [
    { group: 'Design Tools', items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva'] },
    {
      group: 'UI/UX & Visual Design',
      items: [
        'UI Design',
        'UX Design',
        'Visual Design',
        'Graphic Design',
        'Wireframing',
        'Prototyping',
        'Interaction Design',
        'User Research',
        'Information Architecture',
        'Design Systems',
        'A/B Testing',
      ],
    },
    { group: 'Web & Technical', items: ['HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'Responsive Design', 'Agile Methodology'] },
    { group: 'Creative & Motion', items: ['Blender (3D)', 'Unreal Engine', 'DaVinci Resolve', 'Premiere Pro', 'After Effects'] },
  ],
  certifications: [
    'UX/UI Design Professional Program + AI Ready — Aspira Design',
    'UI/UX Design — Great Learning',
    'Immersive Experience Design — AR/VR/XR Workshop',
  ],
  beyond: {
    eyebrow: 'My Hobbies',
    paragraphs: [
      'Beyond my profession, I find deep connection and balance in the things I genuinely love. Playing the guitar gives me a sense of rhythm and emotional clarity. I enjoy spending time in solitude, cycling long distances, exploring new places, and expressing myself through drawing. These moments are not just hobbies — they are personal spaces where I reset, reflect, and recharge.',
      "I also enjoy gaming, listening to music, and constantly learning new skills. Learning excites me, but applying what I learn in real-time gives me even greater satisfaction. Whether it's experimenting with new ideas or refining small details, I value growth through practical execution.",
      'All these experiences contribute directly to my creative thinking. They help me manage stress, think independently, and approach problems with a fresh perspective. This balance between passion and practice is what continuously fuels my creativity and drives me to create with intention and originality.',
    ],
    gallery: [
      { label: 'Guitar', src: '/media/hobbies/guitar.webp', w: 204, h: 272 },
      { label: 'Cycling', src: '/media/hobbies/cycle.webp', w: 192, h: 284 },
      { label: 'Drawing', src: '/media/hobbies/draw.webp', w: 198, h: 264 },
      { label: 'Gaming', src: '/media/hobbies/play.webp', w: 198, h: 264 },
      { label: 'Music', src: '/media/hobbies/song.webp', w: 206, h: 256 },
      { label: 'Anime', src: '/media/hobbies/anime.webp', w: 204, h: 272 },
      { label: 'Editing', src: '/media/hobbies/edit.webp', w: 198, h: 264 },
      { label: 'Calisthenics', src: '/media/hobbies/calisthenics.webp', w: 224, h: 224 },
    ],
  },
  footer: {
    eyebrow: 'Open to new projects · 2027',
    headline: "Let's build something great.",
  },
};

export const onTheClock = {
  title: 'On the clock.',
  handoff: 'Here’s some of that work, from end-to-end case studies to smaller interface pieces.',
  coverTitle: 'A selection of digital products, interfaces, and visual experiences I’ve worked on.',
};

export type FrontendProject = {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
  context: string;
  href?: string;
};

/** Verified Frontend Projects ("The Art of Frontend") from arjunaadhith.com/#projects */
export const frontendProjects: FrontendProject[] = [
  {
    id: 'paradize',
    label: 'Paradize',
    title: 'Paradize — Modern E-Commerce Experience',
    src: '/media/fe/paradize.webp',
    alt: 'Paradize — Modern E-Commerce Experience',
    context: 'A sleek e-commerce platform with intuitive navigation, modern UI design, and user-focused interface for a seamless shopping experience.',
    href: 'https://paradize-ecom.netlify.app/',
  },
  {
    id: 'rideease',
    label: 'RideEase',
    title: 'RideEase — Premium Car Rentals',
    src: '/media/fe/rideease.webp',
    alt: 'RideEase — Premium Car Rentals',
    context: 'A refined car rental platform offering seamless booking, premium vehicle selection, and a user-focused interface designed for effortless travel experiences.',
    href: 'https://rideease-car.netlify.app/',
  },
  {
    id: 'flixora',
    label: 'Flixora',
    title: 'Flixora — Redefining the Streaming Experience',
    src: '/media/fe/flixora.webp',
    alt: 'Flixora — Redefining the Streaming Experience',
    context: 'A modern streaming platform with intuitive UI, seamless navigation, and a cinematic design focused on clarity and user engagement.',
    href: 'https://flixora-streaming-platform.netlify.app/',
  },
  {
    id: 'codefest',
    label: 'CodeFest 2k25',
    title: 'CodeFest 2k25 — Department Symposium Website',
    src: '/media/fe/codefest.webp',
    alt: 'CodeFest 2k25 — Department Symposium Website',
    context: 'A vibrant website for our department symposium 2k25, showcasing event details, schedules, and easy registration for participants.',
    href: 'https://codefest-2k25.netlify.app/',
  },
];

export type CaseStudySlide =
  | { type: 'image'; src: string; alt: string }
  | { type: 'figma'; src: string; title: string }
  | { type: 'video'; src: string };

export type CaseStudyConfig = {
  background: string;
  theme: 'pgian' | 'light' | 'kfc';
  gap: number;
  radius: number;
  slides: CaseStudySlide[];
};

export type Project = {
  id: string;
  discipline: string;
  title: string;
  context: string;
  credit: string;
  cover: string;
  frames: string[];
  caseStudy: CaseStudyConfig;
  href?: string;
  figmaEmbed?: string;
  video?: string;
  accent?: string;
  ratio?: string;
};

/** Exact 10-screen Moviola sequence: existing portfolio thumbnail (01) + 9 preview frames (02..10). */
const previewFrames = (id: string) => [
  `/media/projects/${id}.webp`,
  ...Array.from({ length: 9 }, (_, i) => `/media/frames/${id}/${i}.webp`),
];

const pgianFigmaEmbed =
  'https://embed.figma.com/proto/lWsDnP0v31UwMMMaF1Dp24/Pgian?node-id=738-2725&p=f&viewport=251%2C392%2C0.09&scaling=scale-down&content-scaling=fixed&starting-point-node-id=84%3A2&page-id=8%3A2&embed-host=share';

const pgianSlides: CaseStudySlide[] = [
  ...Array.from({ length: 53 }, (_, i) => ({
    type: 'image' as const,
    src: `/media/case-studies/pgian/p${i + 1}.webp`,
    alt: `Pgian case study slide ${i + 1}`,
  })),
  { type: 'figma', src: pgianFigmaEmbed, title: 'Pgian Figma prototype' },
  ...Array.from({ length: 5 }, (_, i) => ({
    type: 'image' as const,
    src: `/media/case-studies/pgian/p${55 + i}.webp`,
    alt: `Pgian case study slide ${55 + i}`,
  })),
];

const buildoSlides: CaseStudySlide[] = Array.from({ length: 33 }, (_, i) => ({
  type: 'image',
  src: `/media/case-studies/buildo/b${i + 1}.webp`,
  alt: `Buildo case study slide ${i + 1}`,
}));

const tnstcSlides: CaseStudySlide[] = [
  ...Array.from({ length: 18 }, (_, i) => ({
    type: 'image' as const,
    src: `/media/case-studies/tnstc/s${i + 1}.webp`,
    alt: `TNSTC case study slide ${i + 1}`,
  })),
  { type: 'video', src: '/media/projects/tnstc.mp4' },
  { type: 'image', src: '/media/case-studies/tnstc/s19.webp', alt: 'TNSTC case study slide 19' },
];

const swayamSlides: CaseStudySlide[] = Array.from({ length: 26 }, (_, i) => ({
  type: 'image',
  src: `/media/case-studies/swayam/s${i + 1}.webp`,
  alt: `Swayam case study slide ${i + 1}`,
}));

const stucorSlides: CaseStudySlide[] = Array.from({ length: 29 }, (_, i) => ({
  type: 'image',
  src: `/media/case-studies/stucor/s${i + 1}.webp`,
  alt: `Stucor case study slide ${i + 1}`,
}));

const kfcSlides: CaseStudySlide[] = Array.from({ length: 48 }, (_, i) => ({
  type: 'image',
  src: `/media/case-studies/kfc/k${i + 1}.webp`,
  alt: `KFC case study slide ${i + 1}`,
}));

export const projects: Project[] = [
  {
    id: 'pgian',
    discipline: 'Mobile App Design',
    title: 'Pgian',
    context: 'Find your space. Feel at home with Pgian — a PG and hostel discovery app, taken from research and flows to a full interactive Figma prototype.',
    credit: 'Case study. UX research, UI design, prototyping.',
    cover: '/media/projects/pgian.webp',
    href: 'https://www.figma.com/proto/lWsDnP0v31UwMMMaF1Dp24/Pgian?node-id=738-2725&p=f&starting-point-node-id=84%3A2&page-id=8%3A2',
    figmaEmbed: pgianFigmaEmbed,
    accent: '#7cff2b',
    frames: previewFrames('pgian'),
    caseStudy: {
      background: 'linear-gradient(to bottom, #ccff00 0%, #58ff00 100%)',
      theme: 'pgian',
      gap: 0,
      radius: 0,
      slides: pgianSlides,
    },
  },
  {
    id: 'kfc',
    discipline: 'App Redesign',
    title: 'KFC',
    context: 'The craving just got an upgrade. A redesign of the KFC ordering app — meet the new KFC experience.',
    credit: 'App redesign. UI/UX, visual design.',
    cover: '/media/projects/kfc.webp',
    accent: '#E4002B',
    frames: previewFrames('kfc'),
    caseStudy: {
      background: '#E4002B',
      theme: 'kfc',
      gap: 0,
      radius: 0,
      slides: kfcSlides,
    },
  },
  {
    id: 'buildo',
    discipline: 'Product Design',
    title: 'Buildo',
    context: 'Buildo simplifies construction material ordering, making procurement fast, transparent and effortless for builders, contractors and homeowners.',
    credit: 'Procurement app. Product design, UI/UX.',
    cover: '/media/projects/buildo.webp',
    accent: '#f0e214',
    frames: previewFrames('buildo'),
    caseStudy: {
      background: '#f4f4f4',
      theme: 'light',
      gap: 0,
      radius: 0,
      slides: buildoSlides,
    },
  },
  {
    id: 'tnstc',
    discipline: 'Website Redesign',
    title: 'TNSTC',
    context: 'Simplifying bus travel across Tamil Nadu — a modern redesign of the TNSTC website focused on easier ticket booking, clearer navigation and a user-friendly travel experience.',
    credit: 'Bus booking redesign. UX research, UI design.',
    cover: '/media/projects/tnstc.webp',
    video: '/media/projects/tnstc.mp4',
    accent: '#3b82f6',
    frames: previewFrames('tnstc'),
    caseStudy: {
      background: '#f4f4f4',
      theme: 'light',
      gap: 24,
      radius: 20,
      slides: tnstcSlides,
    },
  },
  {
    id: 'swayam',
    discipline: 'Experience Redesign',
    title: 'Swayam',
    context: 'SWAYAM, the e-learning platform, redesigned for seamless access — instant course entry, clear learning paths and a frictionless study experience.',
    credit: 'E-learning redesign. UX, UI, accessibility.',
    cover: '/media/projects/swayam.webp',
    accent: '#6366f1',
    frames: previewFrames('swayam'),
    caseStudy: {
      background: '#ffffff',
      theme: 'light',
      gap: 0,
      radius: 0,
      slides: swayamSlides,
    },
  },
  {
    id: 'stucor',
    discipline: 'Desktop Product Design',
    title: 'Stucor',
    context: 'Designing Stucor for desktop — a study companion made for Anna University affiliated college students, built around fast access to academic resources.',
    credit: 'Desktop experience. UI/UX, visual design.',
    cover: '/media/projects/stucor.webp',
    accent: '#06b6d4',
    frames: previewFrames('stucor'),
    caseStudy: {
      background: '#ffffff',
      theme: 'light',
      gap: 0,
      radius: 0,
      slides: stucorSlides,
    },
  },
];

export type Strip = {
  id: string;
  caption: string;
  frames: string[];
  posterFrame: number;
  posterStill?: string;
  posterGif?: string;
  posterVideo?: string;
};

/** Design explorations — the light-table strips (hover scrubs through each set). */
export const explorations = {
  title: 'Design explorations',
  note: 'Smaller UI experiments, wallpapers, illustrations and visual pieces.',
  strips: [
    {
      id: 'illustration',
      caption: 'Illustrations',
      posterFrame: 0,
      posterStill: '/media/ill/illustrations-v2-still.webp',
      posterGif: '/media/ill/illustrations-v2.gif',
      frames: [
        '/media/ill/i1.webp',
        '/media/ill/i2.webp',
        '/media/ill/i3.webp',
        '/media/ill/i4.webp',
        '/media/ill/i5.webp',
        '/media/ill/i6.webp',
        '/media/ill/i7.webp',
        '/media/ill/i8.webp',
        '/media/ill/i9.webp',
        '/media/ill/i10.webp',
        '/media/ill/i11.webp',
      ],
    },
    {
      id: 'wallpaper',
      caption: 'Wallpaper',
      posterFrame: 0,
      posterStill: '/media/multi/wallpaper-thumb-still.webp',
      posterVideo: '/media/multi/wallpaper-thumb.mp4',
      frames: ['/media/multi/m4.webp', '/media/multi/m5.webp', '/media/multi/m2.webp'],
    },
    {
      id: 'interfaces',
      caption: 'Interfaces',
      posterFrame: 2,
      posterStill: '/media/ui/interfaces-thumb-still.webp',
      posterVideo: '/media/ui/interfaces-thumb.mp4',
      frames: ['/media/ui/1.webp', '/media/ui/2.webp', '/media/ui/3.webp', '/media/ui/4.webp', '/media/ui/5.webp', '/media/ui/6.webp', '/media/ui/7.webp', '/media/ui/8.webp', '/media/ui/9.webp'],
    },
  ] as Strip[],
  /** titles for the exploration frames (from arjunaadhith.com) */
  labels: {
    '/media/ui/1.webp': 'Mustang Hero UI',
    '/media/ui/2.webp': 'Pet Frnd',
    '/media/ui/3.webp': 'TS Motors',
    '/media/ui/4.webp': 'Google Sheet',
    '/media/ui/5.webp': 'Apple control center',
    '/media/ui/6.webp': 'Music player',
    '/media/ui/7.webp': 'Yacht Booking',
    '/media/ui/8.webp': 'Login Page',
    '/media/ui/9.webp': 'DDDAS Site Design',
    '/media/multi/m2.webp': 'McLaren — Let’s Start New Era',
    '/media/multi/m4.webp': 'Never Settle',
    '/media/multi/m5.webp': 'Awaken',
  } as Record<string, string>,
  /** verified external redirect URLs for Wallpapers & Interfaces (from arjunaadhith.com) */
  links: {
    '/media/multi/m4.webp': 'https://wallstack.vercel.app/',
    '/media/multi/m5.webp': 'https://wallstack.vercel.app/',
    '/media/multi/m2.webp': 'https://wallstack.vercel.app/',
    '/media/ui/1.webp':
      'https://www.figma.com/proto/Xn0Rv3Buz1MFrvVvzMDwqX/Mustang-Hero-section?node-id=9-2&viewport=93%2C257%2C0.26&t=PYI5VwL9ocKcwtvL-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    '/media/ui/2.webp':
      'https://www.figma.com/proto/b0oJ5zPBtnU1Nb2v998pyl/Pet-Frnd?page-id=0%3A1&node-id=8-2&p=f&viewport=124%2C610%2C0.36&t=3l9jE8RIDk5x3itd-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=8%3A2',
    '/media/ui/3.webp':
      'https://www.figma.com/proto/sMiKy8vqCBgqGw2QYWXKp5/TS-MOTORS?page-id=0%3A1&node-id=4-3&p=f&viewport=62%2C418%2C0.22&t=tPUShUGbfKycNK7D-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=4%3A3&show-proto-sidebar=1',
    '/media/ui/4.webp':
      'https://www.figma.com/proto/1EXdPGE9ee6CT9m7TOaT3G/Google-Sheet-UI?page-id=0%3A1&node-id=1-8&viewport=161%2C430%2C0.79&t=WMM4bVIK5p1TsLpP-1&scaling=scale-down&content-scaling=fixed',
    '/media/ui/5.webp':
      'https://www.figma.com/proto/DRSTFzuFqxQzIQJgyAeErs/Apple-Control-Center-Glass-UI?page-id=1%3A2&node-id=3-3&viewport=930%2C1967%2C0.34&t=NnPwPJqwLJ06caQF-1&scaling=scale-down&content-scaling=fixed',
    '/media/ui/6.webp':
      'https://www.figma.com/proto/929gYewDfQUwWcfhbgq5A3/Music-UI-Vision?page-id=0%3A1&node-id=1-2&viewport=346%2C382%2C0.77&t=2HpKgEDGGyCxceIY-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2',
    '/media/ui/7.webp':
      'https://www.figma.com/proto/3rnSAp7DD9GnHI7vl5Yeco/Yacht-Booking?page-id=0%3A1&node-id=1-2&viewport=240%2C457%2C0.54&t=xpDAYoVJG4CJPOLB-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2',
    '/media/ui/8.webp':
      'https://www.figma.com/proto/FXAYL15VONilLo2ApgF0ag/Untitled?page-id=0%3A1&node-id=118-4&viewport=-1127%2C151%2C0.15&t=40pru97sFl0w3Kx9-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=102%3A2',
    '/media/ui/9.webp':
      'https://www.figma.com/proto/1itf6UuzeiXOBFBhmhj4eM/DDDAS-Design?page-id=0%3A1&node-id=1-2&viewport=240%2C164%2C0.09&t=7HYdcdULhxg9uwW2-1&scaling=min-zoom&content-scaling=fixed',
  } as Record<string, string>,
};

export type Film = {
  id: string;
  title: string;
  titleStyle?: 'ransom';
  titleImage?: string;
  kicker: string;
  cut: 'hard' | 'dissolve' | 'wipe';
  media: string;
  href: string;
  ratio: string;
  theme: { paper: string; ink: string; accent: string; glow: string; font: string; titleCase: string; tracking: string; scale: number };
};

export const offTheClock = {
  title: 'Off the clock',
  description: 'Personal experiments and side projects made just for fun.',
  emoji: '🎸',
  cover: '/media/hobbies/guitar.webp',
  films: [
    {
      id: 'wallstack',
      title: 'WallStack',
      kicker: 'A wallpaper collection I designed and built — home to posters like Never Settle, Awaken and the McLaren series.',
      cut: 'hard',
      media: '/media/multi/wallstack.webp',
      href: 'https://wallstack.vercel.app/',
      ratio: '1200 / 508',
      theme: { paper: '#1b0d08', ink: '#f4ece6', accent: '#d7401f', glow: '#bbf397', font: 'var(--font-film-magazine)', titleCase: 'uppercase', tracking: '0.01em', scale: 1.2 },
    },
    {
      id: 'highway-rush',
      title: 'Highway Rush',
      titleStyle: 'ransom',
      kicker: 'Game development experiment — a fast-paced arcade highway racer designed and built from scratch to play right in the browser.',
      cut: 'dissolve',
      media: '/media/multi/highway-rush.gif',
      href: 'https://mini-car-game.netlify.app/',
      ratio: '4 / 3',
      theme: { paper: '#0f0709', ink: '#f8f5f0', accent: '#dc1c24', glow: '#d41c24', font: 'var(--font-film-magazine)', titleCase: 'uppercase', tracking: '-0.02em', scale: 0.86 },
    },
    {
      id: 'aston-martin-3d',
      title: 'Aston Martin Valhalla',
      titleImage: '/media/multi/aston-martin-title.webp',
      kicker: 'A high-detail 3D hypercar model of the Aston Martin Valhalla — crafted with aerodynamic curves, carbon-fiber textures, and studio realism.',
      cut: 'wipe',
      media: '/media/multi/aston-martin-3d.gif',
      href: 'https://3d-car-model-design.netlify.app/',
      ratio: '16 / 10',
      theme: { paper: '#060c1a', ink: '#eef4ff', accent: '#2d88ff', glow: '#1d6bff', font: 'var(--font-film-silksong)', titleCase: 'none', tracking: '0.03em', scale: 0.72 },
    },
  ] as Film[],
};

export type ExploreCategory =
  | 'All'
  | 'Graphic Design'
  | 'Logos'
  | '3D Model'
  | 'Game'
  | 'Wallpapers'
  | 'Others';

export type ExploreProject = {
  id: number;
  title: string;
  label: string;
  category: Exclude<ExploreCategory, 'All'>;
  src: string;
  href: string;
  /** Short badge kind shown on card & shelf caption (e.g. '3D Concept', 'Shipped', 'Experiment') */
  kind: string;
  /** Rich multi-paragraph concept story displayed in the bottom project sheet */
  concept: string[];
  /** Metadata tags displayed as `kind · tag1 · tag2` below the concept */
  tags: string[];
  /** Featured 2x2 bento span in Playground Grid mode */
  featured?: boolean;
  /** Dark studio backdrop for transparent 3D GIFs */
  studio?: boolean;
};

/** Complete Multidisciplinary Playground ("Playground") from arjunaadhith.com */
export const exploreMore = {
  eyebrow: 'Multidisciplinary Playground · 13 Works',
  title: 'Playground',
  lead: '3D models, graphic posters, brand identities, browser games, and interactive experiments from across my archive.',
  cta: 'Explore the Playground',
  categories: ['All', 'Graphic Design', 'Logos', '3D Model', 'Game', 'Wallpapers', 'Others'] as ExploreCategory[],
  projects: [
    {
      id: 1,
      title: 'Aston Martin Modern Design',
      label: '3D Model',
      category: '3D Model',
      kind: '3D Concept',
      src: '/media/multi/aston-martin-3d.gif',
      href: 'https://3d-car-model-design.netlify.app/',
      featured: true,
      studio: true,
      concept: [
        'A studio-lit 3D modeling study of the Aston Martin Valhalla, crafted to capture aerodynamic body contours, sculpted carbon-fiber surfaces, and dramatic automotive rim lighting.',
        'Every panel crease and wheel arch was modeled and shaded in Blender, then brought onto the web as an interactive real-time showcase to study how physical reflections feel inside a minimal dark stage.',
      ],
      tags: ['Blender 3D', 'Automotive', 'Lighting'],
    },
    {
      id: 2,
      title: 'WallStack',
      label: 'Wallpaper',
      category: 'Wallpapers',
      kind: 'Shipped',
      src: '/media/multi/wallstack.webp',
      href: 'https://wallstack.vercel.app/',
      featured: true,
      concept: [
        'A curated digital gallery and wallpaper platform I designed and built from scratch to house my poster series — including Never Settle, Awaken, and the McLaren collection.',
        'The layout focuses on zero-friction visual browsing so typography, grain, and color grading remain the hero while visitors preview and download high-resolution artwork effortlessly.',
      ],
      tags: ['Visual Design', 'Web Platform', 'Art Direction'],
    },
    {
      id: 3,
      title: 'Creative Visual Design',
      label: 'Graphic Design',
      category: 'Graphic Design',
      kind: 'Exploration',
      src: '/media/multi/m3.webp',
      href: 'https://nike-shoe-design.netlify.app/',
      concept: [
        'An editorial product composition exploring bold sneaker advertising aesthetics — combining dynamic perspective, high-contrast color blocking, and crisp typographic hierarchy.',
        'Built to test how static graphic poster sensibilities translate into an interactive landing hero with punchy silhouette depth and balanced negative space.',
      ],
      tags: ['Poster Art', 'Typography', 'Product Visuals'],
    },
    {
      id: 4,
      title: 'Brand Identity — RideEase',
      label: 'Logo Design',
      category: 'Logos',
      kind: 'Identity',
      src: '/media/multi/rideease.webp',
      href: 'https://rideease-logo.netlify.app/',
      concept: [
        'A clean, motion-inspired mark and visual identity created for RideEase — a modern car rental experience built around effortless booking and urban mobility.',
        'The geometry pairs sleek automotive speed lines with approachable curvature so the emblem reads crisply across app icons, signage, and digital interfaces.',
      ],
      tags: ['Logo Design', 'Branding', 'Geometry'],
    },
    {
      id: 5,
      title: 'Organic Brand Identity',
      label: 'Logo Design',
      category: 'Logos',
      kind: 'Identity',
      src: '/media/multi/thl.webp',
      href: 'https://thl-logo.netlify.app/',
      concept: [
        'A nature-rooted brand identity crafted around calm, organic forms and earthy visual balance — emphasizing authenticity, purity, and warmth.',
        'Developed from hand-drawn emblem explorations into a scalable vector system suited for packaging, digital storefronts, and editorial collateral.',
      ],
      tags: ['Logo Design', 'Visual System', 'Packaging'],
    },
    {
      id: 6,
      title: 'QR Code Generator',
      label: 'Frontend Development',
      category: 'Others',
      kind: 'Utility',
      src: '/media/multi/qr.webp',
      href: 'https://qr-code-gens.netlify.app/',
      concept: [
        'A lightweight, instant QR code generator designed around clarity and speed — turning any URL or text snippet into a clean, downloadable code in a single step.',
        'Focused on removing clutter common to online utilities by pairing crisp feedback states with a minimal, distraction-free interface.',
      ],
      tags: ['Frontend', 'Micro-Tool', 'UI Design'],
    },
    {
      id: 7,
      title: 'Account Form Validation UI',
      label: 'Frontend Development',
      category: 'Others',
      kind: 'Component',
      src: '/media/multi/form.webp',
      href: 'https://formvalidation-ui.netlify.app/',
      concept: [
        'An interaction study in real-time form validation — exploring how micro-copy, inline states, and gentle visual cues can make sign-up flows feel reassuring rather than punitive.',
        'Every input state transitions cleanly with instant feedback on format, strength, and completion so users never have to guess what went wrong.',
      ],
      tags: ['Interaction', 'Forms', 'Frontend'],
    },
    {
      id: 8,
      title: 'Neumorphic Calculator Interface',
      label: 'UI Development',
      category: 'Others',
      kind: 'Concept',
      src: '/media/multi/cals.webp',
      href: 'https://neumorphic-calcs.netlify.app/',
      concept: [
        'A tactile soft-UI experiment translating physical desk-calculator hardware into the browser using layered dual-directional shadows and recessed press states.',
        'Explored surface light direction, button depth, and crisp numeric legibility so every key feels physically depressible on click.',
      ],
      tags: ['Soft UI', 'CSS Craft', 'Prototyping'],
    },
    {
      id: 9,
      title: 'Highway Rush Game',
      label: 'Game Development',
      category: 'Game',
      kind: 'Playable',
      src: '/media/multi/car-game.webp',
      href: 'https://mini-car-game.netlify.app/',
      concept: [
        'A fast-paced arcade highway racer designed and coded from scratch to run natively in the browser with responsive lane dodging and escalating speed.',
        'Built as an off-the-clock experiment in game loops, collision feel, visual rhythm, and instant pick-up-and-play feedback.',
      ],
      tags: ['Game Dev', 'Canvas', 'Arcade'],
    },
    {
      id: 10,
      title: 'Portfolio 2k26',
      label: 'Portfolio Website',
      category: 'Others',
      kind: 'Archive',
      src: '/media/multi/portfolio-2k26.gif',
      href: 'https://arjunaadhith-portfolio-2k26.netlify.app/',
      featured: true,
      concept: [
        'My 2026 personal portfolio edition — combining bold editorial typography, physics-driven footer interactions, and case study storytelling into a cohesive personal showcase.',
        'Served as a creative stepping stone for experimenting with kinetic micro-interactions, dark/light contrast, and custom motion choreography.',
      ],
      tags: ['Web Design', 'Motion', 'Archive'],
    },
    {
      id: 11,
      title: 'Portfolio 2k25',
      label: 'Portfolio Website',
      category: 'Others',
      kind: 'Archive',
      src: '/media/multi/portfolio-2k25.gif',
      href: 'https://arjunaadhith-portfolio-2k25.netlify.app/',
      concept: [
        'An earlier milestone in my personal portfolio journey — focused on clean grid presentation, fast load performance, and straightforward project discovery.',
        'Preserved in the Playground as a snapshot of how my visual craft, typography, and frontend engineering have evolved year over year.',
      ],
      tags: ['Web Design', 'Frontend', 'Archive'],
    },
    {
      id: 12,
      title: 'Duplicate Finder Pro',
      label: 'Frontend Development',
      category: 'Others',
      kind: 'Shipped',
      src: '/media/multi/duplicate-finder.webp',
      href: 'https://duplicate-finder-pro.vercel.app/',
      concept: [
        'A sleek product landing experience designed and engineered for Duplicate Finder Pro — translating a technical storage-cleanup utility into a trustworthy, modern software brand.',
        'Structured around scannable feature highlights, clear visual proof, and direct store conversion paths.',
      ],
      tags: ['Product Web', 'UI/UX', 'Shipped'],
    },
    {
      id: 13,
      title: 'Duplicate Finder Pro App',
      label: 'App Development',
      category: 'Others',
      kind: 'Shipped',
      src: '/media/multi/dddas.webp',
      href: 'https://play.google.com/store/apps/details?id=com.nikocomet.duplicatefinderpro',
      concept: [
        'An Android utility application published on the Google Play Store that scans, groups, and safely clears duplicate photos, videos, and files to reclaim device storage.',
        'Designed the mobile UX around effortless one-tap scanning, transparent file previews, and confidence-building cleanup summaries.',
      ],
      tags: ['Android App', 'Mobile UX', 'Play Store'],
    },
  ] as ExploreProject[],
};

export type Role = { company: string; role: string; period: string; year: string; type: string; logo: string; tags: string[] };

export const experience = {
  headingContext: ['Teams I’ve', 'with.'],
  headingWord: 'designed',
  primary: [
    {
      company: 'ZOHO Corporation',
      role: 'UI/UX & Visual Designer',
      period: 'July 2025 – December 2025',
      year: 'Jul–Dec',
      type: '2025',
      logo: '/media/logos/zoho.webp',
      tags: ['Figma', 'Nila', 'Design Systems'],
    },
    {
      company: 'Aspira Design',
      role: 'Creative Designer · Visual & Web UI',
      period: 'June – Sep 2026',
      year: 'Jun–Sep',
      type: '2026',
      logo: '/media/logos/aspira.webp',
      tags: ['Poster Design', 'Visual Design'],
    },
    {
      company: 'Error Makes Clever',
      role: 'UI/UX Designer · Website Revamp',
      period: 'March – April 2026',
      year: 'Mar–Apr',
      type: '2026',
      logo: '/media/logos/emc.webp',
      tags: ['UX Research', 'Usability Testing'],
    },
    {
      company: 'Duhzine IT Solutions',
      role: 'UI/UX Designer · Client Web Design',
      period: 'May – Aug 2026',
      year: 'May–Aug',
      type: '2026',
      logo: '/media/logos/duhzine.webp',
      tags: ['Web Design', 'Prototyping'],
    },
  ] as Role[],
  secondaryLeft: [
    { name: 'Unified Mentors', reach: 'Full Stack Dev', unit: 'MERN Web Apps · 2025', logo: '/media/logos/unified.svg' },
    { name: 'ZOHO Corporation', reach: 'UI/UX & Visual', unit: 'Enterprise Suite · 2025', logo: '/media/logos/zoho.webp' },
    { name: 'NSIC', reach: 'Frontend Dev', unit: 'Responsive Web UI · 2024', logo: '/media/logos/nsic.webp' },
    { name: 'Error Makes Clever', reach: 'UI/UX Design', unit: 'UX Research & Flows · 2026', logo: '/media/logos/emc.webp' },
  ],
  secondaryRight: [
    { name: 'GB Tech Corp', reach: 'Java Full Stack', unit: 'Spring Boot & Angular · 2025', logo: '/media/logos/gbtech.webp' },
    { name: 'Duhzine IT Solutions', reach: 'UI/UX Design', unit: 'Client Websites · 2026', logo: '/media/logos/duhzine.webp' },
    { name: 'Aspira Design', reach: 'Creative Design', unit: 'Posters & Web UI · 2026', logo: '/media/logos/aspira.webp' },
    { name: 'NSIC', reach: 'Web Interfaces', unit: 'Accessible UI · 2024', logo: '/media/logos/nsic.webp' },
  ],
};

export const contact = {
  eyebrow: 'Available for creative collaborations & new opportunities',
  titleLines: ['Let’s create', 'something meaningful.'],
  lead: 'Creative design, interfaces and digital products. Based in Chennai, working anywhere.',
};
