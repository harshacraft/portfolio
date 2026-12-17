// All portfolio content lives here. Source: info.txt
export const profile = {
  name: 'SK Harshavardhan',
  firstName: 'Harshavardhan',
  roles: ['Developer', 'Graphic Designer', 'AI Explorer'],
  location: 'Chennai, Tamil Nadu, India',
  email: 'skharshavardhan031@gmail.com',
  linkedin: 'https://linkedin.com/in/sk-harshavardhan',
  github: 'https://github.com/harshacraft',
  githubHandle: 'harshacraft',
  resume: '/SK-Harshavardhan-Resume.pdf',
  photo: '/photo.jpeg',
  bio: "I'm SK Harshavardhan, a final-year BCA Data Science student passionate about AI, web development, data analytics and UI/UX design. I enjoy turning innovative ideas into practical digital solutions, building user-centric applications and exploring emerging technologies to solve real-world problems.",
  languages: ['English', 'Tamil'],
}

export const education = {
  college: 'Vels Institute of Science, Technology & Advanced Studies (VISTAS)',
  short: 'VISTAS',
  degree: 'Bachelor of Computer Applications (BCA)',
  specialisation: 'Data Science',
  years: '2024 – 2027',
  current: 'Final Year',
  coursework: [
    'Artificial Intelligence & Machine Learning',
    'Exploratory Data Analysis',
    'Database Management Systems',
    'Web Development',
    'Python Programming',
    'Operating Systems',
    'Cybersecurity',
  ],
}

export type Project = {
  id: 'earth' | 'vel' | 'mack'
  name: string
  kind: string
  description: string
  contribution: string
  tech: string[]
  live?: string
  liveLabel?: string
}

export const projects: Project[] = [
  {
    id: 'earth',
    name: 'Earth Tekniks',
    kind: 'Industrial Monitoring Dashboard',
    description:
      'A real-time industrial monitoring dashboard that tracks moisture levels, gauge temperature, device diagnostics and historical sensor data.',
    contribution:
      'Developed the dashboard, database integration, automatic data refresh, diagnostic interface, device configuration and downloadable reports.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Chart.js', 'DataTables', 'XAMPP'],
  },
  {
    id: 'vel',
    name: 'Vel Distributors',
    kind: 'Business Website',
    description:
      "A responsive business website designed to showcase the company's products, services and business information through a modern interface.",
    contribution: 'Website development, responsive design, UI/UX implementation and animations.',
    tech: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://veldistributors.com',
    liveLabel: 'veldistributors.com',
  },
  {
    id: 'mack',
    name: 'Mack Beauty Parlour',
    kind: 'Appointment Booking System',
    description:
      'A digital appointment booking system that simplifies the process of scheduling beauty parlour services for customers.',
    contribution: 'Developed the booking interface, responsive layouts and user experience.',
    tech: ['React', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://mack-sparkle-glow.lovable.app/',
    liveLabel: 'Live demo',
  },
]

export const experience = [
  {
    role: 'Front-End Developer Intern',
    org: 'VEL Distributors',
    place: 'Chennai',
    period: 'Jun 2026 – Jul 2026',
    points: [
      "Developed and deployed the company's official website using React.js, Tailwind CSS, HTML5 and CSS3, giving the business its first mobile-responsive online presence.",
      'Gathered requirements directly from the business owner and turned them into pages that matched the brand.',
      'Built reusable React components and animations with Framer Motion, optimized for fast loading, SEO and accessibility.',
      'Took ownership of the project from first discussion to live launch.',
    ],
  },
  {
    role: 'IoT Engineering Intern',
    org: 'Earth Tekniks Private Limited',
    place: 'Chennai',
    period: 'Jun 2025 – Jul 2025',
    points: [
      'Built a real-time monitoring system using Arduino and IoT sensors.',
      'Developed the web dashboard for remote tracking of sensor data.',
      'Automated daily alert and diagnostic reports, reducing the need for manual site visits.',
    ],
  },
  {
    role: 'Founder',
    org: 'AnimeFrames Hub',
    place: 'Chennai',
    period: '2024 – Present',
    points: [
      'Founded and run an online business selling anime-themed polaroids and posters.',
      'Handle customer enquiries, orders and follow-ups directly, building repeat customers through good service.',
      'Manage product design, pricing, order processing and delivery end to end.',
      'Promote products through social media content to reach new customers and grow sales.',
    ],
  },
]

export const certifications = [
  { name: 'Data Analytics Job Simulation', issuer: 'Deloitte (Forage)', date: 'Jul 2026' },
  { name: 'Vibe Coding for Beginners (AI-Assisted Development)', issuer: 'AatralOne Community', date: 'Apr 2026' },
  { name: 'Cyber Warfare and Ethical Hacking Workshop', issuer: 'KRCT and Ozone Cyber Security', date: 'Apr 2025' },
]

export const skillGroups = [
  { title: 'Languages', items: ['Python (Basic)', 'SQL', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'PHP'] },
  { title: 'Frameworks & Libraries', items: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Chart.js'] },
  {
    title: 'Tools & Technologies',
    items: ['Power BI', 'Figma', 'Microsoft Office', 'Arduino', 'MySQL', 'XAMPP', 'Cursor AI', 'AI-assisted dev tools'],
  },
  {
    title: 'Core Skills',
    items: [
      'AI-Assisted Development',
      'UI/UX Design',
      'Web Development',
      'Data Analytics',
      'Dashboard Development',
      'Machine Learning Fundamentals',
    ],
  },
]

export const stats = [
  { value: '2', label: 'Internships' },
  { value: '3', label: 'Shipped projects' },
  { value: '2024', label: 'Running a business since' },
  { value: '3', label: 'Certifications' },
]

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const
