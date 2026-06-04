export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      'JavaScript', 'React.js', 'Next.js', 'Redux',
      'jQuery', 'HTML5', 'CSS & SCSS', 'Tailwind CSS',
      'Bootstrap', 'Material UI',
    ],
  },
  {
    title: 'Backend & Cloud',
    skills: [
      'Node.js', 'Express.js', 'Flask',
      'AWS EC2', 'AWS S3', 'CodePipeline',
      'JWT Authentication',
    ],
  },
  {
    title: 'Databases & Tools',
    skills: [
      'MongoDB', 'Mongoose',
      'Responsive Web Design', 'Git', 'SEO', 'Tally XML Integration',
    ],
  },
]

export const experiences = [
  {
    role: 'Software Developer',
    company: 'Sapat International Pvt. Ltd.',
    location: 'Mumbai',
    period: 'Apr 2024 – Dec 2025',
    bullets: [
      'Designed RESTful APIs in Express.js for user and product management',
      'Integrated MongoDB with Mongoose for schema design and optimized queries',
      'Implemented JWT authentication with login, OTP, refresh, and logout flows',
      'Automated financial processes with Flask and XML integration (Tally)',
      'Deployed backend on AWS EC2; managed scalable cloud environments',
      'Optimized API performance with caching and pagination',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Aegis Care Advisors (CARE24)',
    location: 'Mumbai',
    period: 'Apr 2023 – Jul 2023',
    bullets: [
      'Built Care24 Caregivers Web App using React + SCSS with API integration',
      'Enhanced UX/UI with responsive, user-friendly layouts',
      'Collaborated with backend developers for seamless API integration',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Accenture via JoulesToWatts',
    location: 'Mumbai',
    period: 'Nov 2021 – Nov 2022',
    bullets: [
      'Built iPad-specific websites and emails for Merck Pharmacy (client)',
      'Led collaboration with design and backend teams for seamless integrations',
      'Optimized load times by reducing asset sizes and implementing caching',
      'Delivered interactive UIs using HTML5, CSS3, JavaScript, and React',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Tekno Point Pvt. Ltd.',
    location: 'Mumbai',
    period: 'Dec 2020 – Mar 2021',
    bullets: [
      'Web developer on AEM (Adobe Experience Manager) — modified layouts per client preferences',
      'Developed responsive, cross-browser compatible UIs with HTML5, CSS, jQuery',
    ],
  },
]

export const projects = [
  {
    title: 'MERN E-Commerce App',
    description:
      'Full-stack e-commerce platform with product listing, cart, order placement, and admin dashboard. Includes Razorpay payment gateway, JWT auth, and cloud deployment on Vercel + Render.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'Razorpay', 'Vercel'],
    link: 'https://mern-ecommerce-app-ochre.vercel.app/',
    featured: true,
  },
  {
    title: 'Nagraj AI Assistant',
    description:
      'AI-powered chat assistant with context memory, markdown rendering, and syntax highlighting. Built with Groq API for fast inference and a clean fullstack architecture.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'Groq API'],
    link: 'https://chatbot-frontend-mu.vercel.app/',
    featured: true,
  },
  {
    title: 'Notes Management System',
    description:
      'Full-stack CRUD notes app with search, validation, loading states, error handling, and confirmation dialogs. Built with React + Tailwind frontend and Node/Express/MongoDB backend.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas'],
    link: 'https://notes-management-system-beta.vercel.app/',
    featured: false,
  },
  {
    title: 'Care24 Caregivers Web',
    description:
      'Platform to discover and book caregivers in Mumbai with API-driven listings and seamless UX.',
    tech: ['React', 'SCSS', 'API Integration'],
    link: 'https://service.care24.co.in/',
    featured: false,
  },
  {
    title: 'QR-Based Ordering System',
    description:
      'QR4Order + QR4Admin — customer ordering and admin management apps with role-based JWT auth, RESTful APIs, and AWS EC2/RDS backend deployment.',
    tech: ['React', 'Express.js', 'MongoDB', 'AWS EC2', 'JWT'],
    link: null,
    featured: false,
  },
  {
    title: 'Analytics Dashboard',
    description:
      'Sales + user activity analytics with dynamic charts, automated financial reporting via Flask + XML, and CI/CD via AWS CodePipeline.',
    tech: ['React', 'Recharts', 'Flask', 'AWS CodePipeline'],
    link: null,
    featured: false,
  },
  {
    title: 'Admin Dashboard System',
    description:
      'Modern admin UI with charts, user management (search, filter, pagination), dark mode, and collapsible sidebar.',
    tech: ['React', 'Tailwind CSS', 'Recharts', 'Context API'],
    link: 'https://admindashboard-13.netlify.app/',
    featured: false,
  },
  {
    title: 'React MovieCards',
    description:
      'Search-based movie listing app fetching real-time data from public APIs with a clean, fast UI.',
    tech: ['React.js', 'SCSS', 'Public API'],
    link: 'https://nagrajmovie.netlify.app/',
    featured: false,
  },
]

export const links = {
  portfolio: 'https://nagraj-portfolio-site.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/nagraj-vade/',
  github: 'https://github.com/nagraj98433',
  email: 'rajkapool123@gmail.com',
  phone: '+91 9594905854',
}
