// TODO: Replace placeholder URLs with your actual links
export const LINKS = {
  cv: '#',
  linkedin: 'https://www.linkedin.com/in/manfaat-hisham-4966b3291/',
  github: 'https://github.com/MxdX876',
  email: 'mailto:your.email@example.com',
} as const

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#industry-projects' },
  { label: 'Engineering', href: '#engineering-projects' },
  { label: 'Inquiries', href: '#contact' },
] as const

export const HERO = {
  greeting: 'Hello! Meet your AI systems & engineering partner,',
  tagline: 'building intelligent products at the intersection of AI, software, and hardware.',
  name: 'Manfaat Hisham',
  subtitle:
    'Computer Engineering Student | AI Systems | Digital Engineering | Software Development',
  pitch:
    'Building intelligent systems by combining AI workflows, engineering principles, and practical technology solutions.',
  badges: [
    'AI Systems',
    'MATLAB',
    'VHDL',
    'Networking',
    'Web Development',
    'Systems Design',
  ],
} as const

export const ABOUT = {
  paragraphs: [
    "Hi, I'm Manfaat, a Computer Engineering student at Asia Pacific University. I'm interested in artificial intelligence, software engineering, and embedded systems, and I enjoy building projects that turn ideas into practical solutions. Whether it's developing AI applications, creating web platforms, or working on engineering systems, I focus on writing clean, functional solutions while continuously expanding my technical skills.",
  ],
} as const

export interface IndustryProject {
  title: string
  subtitle: string
  role: string
  description: string
  highlights: string[]
  tags: string[]
  caseStudyUrl: string
  /** External project website; use '#' until link is ready */
  websiteUrl?: string
  /** Full project screenshot, e.g. '/projects/konsul.jpg' */
  image?: string
  /** Brand logo for rotating showcase, e.g. '/projects/konsul-logo.png' */
  logo?: string
  rotatingLogo?: boolean
  logoIsolation?: 'all' | 'red'
  note?: string
  accent: string
}

export const INDUSTRY_PROJECTS: IndustryProject[] = [
  {
    title: 'Könsul',
    subtitle: 'Agentic AI Operating System',
    role: 'Lead Analyst | Framework Engineering & System Design',
    description:
      'Helped design an agentic AI operating system by turning professional service workflows into multi-agent architectures with Human-in-the-Loop control for reliability and governance.',
    highlights: [
      'Mapped manual workflows into AI-driven processes',
      'Designed multi-agent interaction frameworks',
      'Built Human-in-the-Loop checkpoints for quality control',
      'Contributed to scalable systems and process optimization',
    ],
    tags: [
      'AI Systems',
      'Workflow Engineering',
      'Systems Design',
      'Process Mapping',
      'Strategic Analysis',
    ],
    caseStudyUrl: '#',
    websiteUrl: 'https://konsul.one/',
    logo: '/projects/konsul-logo.png',
    rotatingLogo: true,
    accent: 'from-violet-100 via-purple-50 to-white',
  },
  {
    title: 'TEDxPalm Jumeirah',
    subtitle: 'Event Support',
    role: 'Operations | Event Experience | Team Coordination',
    description:
      'Supported the execution of a TEDx conference experience at Palm Jumeirah, contributing to event operations, attendee journey, and on-the-day coordination across teams and stakeholders.',
    highlights: [
      'Supported live event operations and logistics',
      'Coordinated attendee and speaker experience on event day',
      'Collaborated with cross-functional event teams',
      'Helped deliver a smooth, high-quality conference experience',
    ],
    tags: [
      'Event Operations',
      'Community Engagement',
      'Public Speaking Events',
      'Team Coordination',
    ],
    caseStudyUrl: '#',
    websiteUrl: 'https://tedxpalmjumeirah.com/',
    logo: '/projects/tedx-palm-jumeirah-logo.png?v=2',
    rotatingLogo: true,
    logoIsolation: 'red',
    accent: 'from-red-100 via-rose-50 to-white',
  },
  {
    title: 'Bitcoin Rails Dubai',
    subtitle: 'Event Director / Project Lead',
    role: 'Event Director / Project Lead',
    description:
      'Joined mid-project to lead Bitcoin Rails Dubai, driving growth, partnerships, financial planning, and operations for a large-scale Bitcoin ecosystem event.',
    highlights: [
      'Directed execution across business development and operations',
      'Built B2B pipelines contributing to AED 195K+ in revenue',
      'Automated outreach workflows to improve lead generation',
      'Coordinated cross-functional teams and external stakeholders',
    ],
    tags: [
      'Project Management',
      'Business Development',
      'Financial Modeling',
      'Sales Operations',
      'Automation',
      'Stakeholder Management',
    ],
    caseStudyUrl: '#',
    logo: '/projects/bitcoin-rails-dubai-logo.png',
    rotatingLogo: true,
    accent: 'from-orange-100 via-amber-50 to-white',
  },
  {
    title: 'Humanity in AI',
    subtitle: 'Convening Platform',
    role: 'Full-Stack Designer & Architect',
    description:
      'Designed a web platform for AI events, combining branding, UI/UX, and interactive functionality into a modern, conversion-focused experience.',
    highlights: [
      'Designed end-to-end user experience and responsive interfaces',
      'Built hybrid event ticketing workflows',
      'Developed interactive JavaScript components',
      'Optimized user journeys and conversion funnels',
    ],
    tags: [
      'UI/UX Design',
      'Web Architecture',
      'JavaScript',
      'User Experience',
      'Front-End Development',
    ],
    caseStudyUrl: '#',
    websiteUrl: 'https://www.humanityinai.org/',
    logo: '/projects/humanity-in-ai-logo.png',
    rotatingLogo: true,
    accent: 'from-yellow-100 via-amber-50 to-white',
  },
]

export interface EngineeringProject {
  title: string
  subtitle: string
  role: string
  description: string
  highlights: string[]
  tags: string[]
  tools: string
  image?: string
  accent: string
  websiteUrl?: string
}

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    title: 'Digital Electronics System Design',
    subtitle: 'Digital Electronics | Logic Design | Circuit Simulation',
    role: 'Digital Electronics | Logic Design | Circuit Simulation',
    description:
      'Designed and analyzed digital electronic circuits by applying combinational and sequential logic principles. The project focused on implementing and verifying digital systems using logic gates, multiplexers, decoders, flip-flops, counters, and registers while ensuring correct functionality through simulation and testing.',
    highlights: [
      'Designed digital logic circuits using combinational and sequential logic',
      'Implemented multiplexers, decoders, flip-flops, counters, and registers',
      'Verified circuit functionality through simulation and testing',
      'Applied Boolean algebra and logic simplification techniques',
      'Analyzed circuit performance and troubleshooting methods',
    ],
    tags: [
      'Digital Electronics',
      'Logic Circuit Design',
      'Combinational Logic',
      'Sequential Logic',
      'Circuit Simulation',
    ],
    tools: 'Digital Electronics | Logic Design | Circuit Simulation',
    accent: 'from-slate-100 via-gray-50 to-white',
  },
  {
    title: 'Analogue Electronics Circuit Analysis',
    subtitle: 'Analog Electronics | Circuit Design | Electronic Analysis',
    role: 'Analog Electronics | Circuit Design | Electronic Analysis',
    description:
      'Designed and analyzed analog electronic circuits to understand the behavior of fundamental electronic components and signal-processing circuits. The project involved circuit analysis, simulation, and performance evaluation using standard electronic design principles.',
    highlights: [
      'Designed and analyzed analog circuits using fundamental electronic components',
      'Studied amplifier, diode, transistor, and operational amplifier (Op-Amp) circuits',
      'Evaluated voltage, current, gain, and frequency response characteristics',
      'Performed circuit simulation and troubleshooting',
      'Applied theoretical concepts to practical electronic system design',
    ],
    tags: [
      'Analog Electronics',
      'Circuit Analysis',
      'Operational Amplifiers',
      'Transistors',
      'Electronic Design',
      'Circuit Simulation',
    ],
    tools: 'Analog Electronics | Circuit Analysis | Electronic Design',
    accent: 'from-amber-100 via-yellow-50 to-white',
  },
  {
    title: 'Java Object-Oriented Application',
    subtitle: 'Java | Object-Oriented Programming | Software Development',
    role: 'Java | Object-Oriented Programming | Software Development',
    description:
      'Developed a Java application by applying object-oriented programming principles to create a structured and maintainable software solution. The project emphasized modular design, reusable code, and efficient problem-solving using core Java concepts.',
    highlights: [
      'Designed applications using object-oriented programming principles',
      'Implemented classes, objects, inheritance, encapsulation, and polymorphism',
      'Developed interactive program functionality with user input validation',
      'Applied exception handling and debugging techniques',
      'Improved software organization through modular programming practices',
    ],
    tags: [
      'Java',
      'Object-Oriented Programming',
      'Software Development',
      'Problem Solving',
      'Debugging',
    ],
    tools: 'Java | Object-Oriented Programming | Software Development',
    accent: 'from-red-100 via-orange-50 to-white',
  },
  {
    title: 'FM Modulation & Demodulation System',
    subtitle: 'MATLAB Simulink | Signal Processing | Communication Systems',
    role: 'MATLAB Simulink | Signal Processing | Communication Systems',
    description:
      'Designed and simulated an FM communication system in MATLAB Simulink, modeling modulation, demodulation, and AWGN noise to analyze performance across SNR levels.',
    highlights: [
      'Built an FM modulation and demodulation model in Simulink',
      'Integrated AWGN noise to evaluate system performance',
      'Analyzed signal quality across different SNR levels',
      'Visualized waveform behavior across the communication pipeline',
    ],
    tags: [
      'MATLAB Simulink',
      'Signal Processing',
      'Communication Systems',
      'Noise Analysis',
      'System Simulation',
    ],
    tools: 'MATLAB | Simulink | Signal Processing',
    accent: 'from-sky-100 via-blue-50 to-white',
  },
  {
    title: 'VHDL Priority Encoder & DEMUX',
    subtitle: 'VHDL | Digital Logic Design | EDA Playground',
    role: 'VHDL | Digital Logic Design | EDA Playground',
    description:
      'Designed and verified digital logic in VHDL, implementing a priority encoder and demultiplexer with simulation-based testbench validation.',
    highlights: [
      'Developed VHDL architectures for priority encoder and demux',
      'Created testbenches for functional verification',
      'Analyzed simulation waveforms to validate outputs',
      'Applied combinational logic and hardware modeling principles',
    ],
    tags: [
      'VHDL',
      'Digital Logic Design',
      'FPGA Concepts',
      'Hardware Description Languages',
      'Simulation & Verification',
    ],
    tools: 'VHDL | Digital Design | EDA Playground',
    accent: 'from-emerald-100 via-green-50 to-white',
  },
  {
    title: 'RIP vs OSPF Performance Analysis',
    subtitle: 'NetSim | Computer Networks | Routing Protocols',
    role: 'NetSim | Computer Networks | Routing Protocols',
    description:
      'Compared RIP and OSPF in simulated network environments, evaluating how routing algorithms affect efficiency, scalability, and reliability.',
    highlights: [
      'Designed and configured network topologies in NetSim',
      'Implemented RIP and OSPF for side-by-side comparison',
      'Evaluated convergence time, routing efficiency, and packet delivery',
      'Documented performance differences between distance-vector and link-state routing',
    ],
    tags: [
      'Computer Networking',
      'Routing Protocols',
      'RIP',
      'OSPF',
      'Network Simulation',
      'Performance Analysis',
    ],
    tools: 'NetSim | Networking | Routing Protocols',
    accent: 'from-orange-100 via-rose-50 to-white',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Programming',
    skills: ['MATLAB', 'Python', 'C/C++', 'JavaScript', 'VHDL'],
  },
  {
    title: 'Engineering Tools',
    skills: [
      'MATLAB Simulink',
      'EDA Playground',
      'Cadence',
      'Logisim',
      'Cisco Packet Tracer',
      'NetSim',
    ],
  },
  {
    title: 'AI & Development',
    skills: [
      'AI Workflow Design',
      'Prompt Engineering',
      'Web Development',
      'Systems Architecture',
      'Automation',
    ],
  },
] as const

export interface ExperienceEntry {
  organization: string
  role: string
  highlights: string[]
  logo?: string
  rotatingLogo?: boolean
  logoIsolation?: 'all' | 'red' | 'left'
  accent?: string
  /** External website; use '#' until link is ready */
  websiteUrl?: string
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    organization: 'Konsälidön',
    role: 'Analyst',
    logo: '/projects/konsalidon-logo.png',
    rotatingLogo: true,
    websiteUrl: 'https://www.konsalidon.com/',
    accent: 'from-violet-100 via-purple-50 to-white',
    highlights: [
      'Research, analysis, and business support work',
      'Synthesized findings into actionable recommendations',
      'Supported cross-functional project delivery',
    ],
  },
  {
    organization: 'TEDxPalm Jumeirah',
    role: 'Event Support',
    logo: '/projects/tedx-palm-jumeirah-logo.png?v=2',
    rotatingLogo: true,
    logoIsolation: 'red',
    websiteUrl: 'https://tedxpalmjumeirah.com/',
    highlights: [
      'Supported live event operations and logistics',
      'Coordinated attendee and speaker experience on event day',
      'Collaborated with cross-functional event teams',
    ],
  },
  {
    organization: 'Singularity University',
    role: 'Admissions Support',
    logo: '/projects/singularity-logo.png',
    rotatingLogo: true,
    logoIsolation: 'left',
    websiteUrl: 'https://www.su.org/',
    accent: 'from-sky-100 via-blue-50 to-white',
    highlights: [
      'Supported prospective student outreach and inquiries',
      'Coordinated admissions workflows and documentation',
      'Collaborated with the admissions team on applicant experience',
    ],
  },
  {
    organization: 'Könsul',
    role: 'Lead Analyst',
    logo: '/projects/konsul-logo.png',
    rotatingLogo: true,
    websiteUrl: 'https://konsul.one/',
    highlights: [
      'Designed AI workflow architectures for agentic systems',
      'Mapped manual processes into autonomous multi-agent loops',
      'Developed Human-in-the-Loop automation frameworks',
    ],
  },
]

export const EDUCATION = {
  institution: 'Asia Pacific University',
  degree: 'Bachelor of Engineering, Computer Engineering',
  graduation: 'Bachelor of Engineering programme',
  modules: [
    'VLSI Design',
    'Signals & Linear Systems',
    'Computer Networks',
    'Control Engineering',
    'Embedded Systems',
    'Data Analytics',
  ],
} as const

export const WORK_SECTION = {
  title: 'Selected work',
  subtitle: 'Industry & consulting projects',
} as const
