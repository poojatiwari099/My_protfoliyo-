const portfolio = {
  personal: {
    name: "Pooja Tiwari",
    role: "Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "MERN Stack Developer",
      "React & Node.js Developer",
      "REST API Developer",
    ],
    intro:
      "Full Stack Developer with 2+ years of experience building scalable web and mobile applications using the MERN stack. Proficient in React.js, Next.js, React Native, Node.js, Express.js and MongoDB. Passionate about clean code, RESTful API design and delivering high-quality solutions. Immediate joiner.",
    email: "poojatiwari09457@gmail.com",
    phone: "+91-9457729262",
    linkedin: "https://www.linkedin.com/in/pooja-tiwari-b41aaa31b",
    github: "https://github.com/poojatiwari099",
    location: "Sector 41, Noida, Uttar Pradesh, India",
    resumeUrl: "/resume.pdf",
    // TODO: photo add karni hai
    profileImage: "",
  },

  about: {
    title: "About Me",
    description: [
      "Full Stack Developer with 2+ years of experience building scalable web and mobile applications using the MERN stack. I work across React.js, Next.js, React Native, Node.js, Express.js and MongoDB to ship production-ready products.",
      "I focus on clean code, secure RESTful API design, JWT authentication and reliable deployments with PM2, Nginx and VPS. Immediate joiner, open to full-time and freelance opportunities.",
    ],
    highlights: [
      "End-to-end MERN feature ownership",
      "Secure REST APIs with JWT",
      "Responsive web & React Native UI",
      "VPS deployment with PM2 & Nginx",
    ],
    stats: [
      { label: "Years Experience", value: 2, suffix: "+" },
      { label: "Projects Built", value: 12, suffix: "+" },
      { label: "Tech Skills", value: 30, suffix: "+" },
      { label: "APIs Shipped", value: 35, suffix: "+" },
    ],
  },

  skills: {
    Languages: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    Frontend: [
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Query",
    ],
    Backend: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "JWT Authentication",
      "Helmet",
      "bcrypt",
      "Role-Based Access Control",
      "Facebook Lead Ads API",
      "Webhooks",
    ],
    Database: ["MongoDB", "MySQL", "Mongoose"],
    Tools: ["Git", "GitHub", "Postman", "VS Code", "NPM"],
    DevOps: ["Docker", "VPS Deployment", "PM2", "Nginx", "Render", "Vercel"],
    Other: [
      "Responsive Web Design",
      "API Integration",
      "CRUD Operations",
      "Debugging",
      "Performance Optimization",
      "Agile/Scrum",
      "SDLC",
    ],
  },

  projects: [
    {
      id: 1,
      name: "FarmacyKart",
      description:
        "Built a full stack pharmacy web application with product listing, search, cart and order flow. Backend APIs handle authentication, product management and order processing. Focused on responsive UI and secure data handling.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
      // TODO: agar public repo hai to link
      github: "",
      live: "https://farmacykart.com/",
      image: "/images/farmacykart.jpg",
      featured: true,
    },
    {
      id: 2,
      name: "Elecmoon",
      description:
        "Developed a responsive website for browsing electronic products with clean catalog layout and enquiry or contact flow. Built REST APIs for product data and integrated them with the React frontend.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      github: "",
      live: "https://elecmoon.com/",
      image: "/images/elecmoon.jpg",
      featured: true,
    },
    {
      id: 3,
      name: "Edunyte",
      description:
        "Developed a full stack education web application with responsive pages and user-friendly navigation. Implemented backend APIs with JWT authentication and MongoDB based data management.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      github: "",
      live: "https://edunyte.com/",
      image: "/images/edunyte.jpg",
      featured: true,
    },
    {
      id: 4,
      name: "OSIT (SpeechGears)",
      description:
        "Worked on frontend and backend of the OSIT web application as part of my role at SpeechGears India. Built responsive UI and RESTful APIs with JWT-based authentication and MongoDB data handling.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      github: "",
      live: "https://osit.speechgears.com/",
      image: "/images/osit.jpg",
      featured: true,
    },
    {
      id: 5,
      name: "Real Estate CRM",
      // category: Full Stack — company project, private
      description:
        "Multi-tenant CRM for real estate teams to manage leads, employees, projects and Facebook Lead Ads integration with role-based access. Full stack CRM platform built with React 19 and Node.js/Express 5. Includes role-based dashboards (Admin, Manager, Employee, Telecaller), lead management and assignment, Facebook Lead Ads integration, and property and project management.",
      tech: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcrypt",
        "Facebook Lead Ads API",
      ],
      github: "",
      live: "https://realtic.in/login",
      image: "/images/real-estate-crm.jpg",
      featured: true,
    },
  ],

  experience: [
    {
      id: 1,
      role: "Software Developer",
      company: "Arsh Technosoft Pvt. Ltd.",
      duration: "Oct 2026 – Present",
      type: "Full-time",
      current: true,
      description: "",
      // TODO: user bhejega, 3-5 points
      bullets: [],
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "Advisekraft Pvt. Ltd.",
      duration: "Jul 2026 – Dec 2026",
      type: "Night Shift",
      current: false,
      description:
        "Built a Real Estate CRM to manage leads, employees, sales teams, projects and properties from one role-based platform.",
      bullets: [
        "Built a Real Estate CRM to manage leads, employees, sales teams, projects and properties from one role-based platform.",
        "Developed responsive React 19 dashboards for Admin, Manager, Employee and Telecaller roles using Tailwind CSS 4.",
        "Designed RESTful APIs using Node.js and Express 5, with JWT authentication and bcrypt password hashing.",
        "Implemented role-based access control (RBAC) so each user sees only the data their role allows.",
        "Built multi-tenant architecture to keep each company's data isolated in MongoDB using Mongoose 9.",
        "Integrated Facebook Lead Ads through OAuth, page connection, webhooks and field mapping to capture leads into the CRM.",
        "Developed lead assignment, follow-up tracking, attendance, notifications and reporting modules.",
        "Secured the backend with Helmet, CORS and rate limiting, and handled API integration and debugging.",
      ],
    },
    {
      id: 3,
      role: "Full Stack Developer",
      company: "Vastora Tech Pvt. Ltd., Noida",
      duration: "1 Feb 2026 – 30 Jun 2026",
      type: "Full-time",
      current: false,
      description:
        "Developed and maintained end-to-end web and mobile applications using the MERN stack and React Native.",
      bullets: [
        "Developed and maintained end-to-end web and mobile applications using the MERN stack and React Native",
        "Built responsive UIs using React.js, Next.js, Tailwind CSS and JavaScript",
        "Designed and developed secure RESTful APIs using Node.js and Express.js following MVC architecture",
        "Designed MongoDB schemas and implemented CRUD operations using Mongoose",
        "Integrated third-party APIs for data exchange and enhanced functionality",
        "Managed VPS deployment using PM2, configured Nginx and handled server monitoring",
        "Optimized application performance by reducing load time",
        "Collaborated with cross-functional teams using Git/GitHub, followed Agile and SDLC",
      ],
    },
    {
      id: 4,
      role: "Full Stack Developer",
      company: "SpeechGears India Pvt. Ltd., Noida",
      duration: "19 Apr 2025 – 31 Dec 2025",
      type: "Full-time",
      current: false,
      description:
        "Developed responsive web applications and RESTful APIs with JWT authentication and MongoDB.",
      bullets: [
        "Developed responsive web applications using React.js, JavaScript, HTML5, CSS3 and Tailwind CSS",
        "Developed RESTful APIs using Node.js and Express.js following MVC architecture",
        "Implemented user authentication, authorization and validation using JWT",
        "Designed and managed MongoDB databases and performed CRUD operations using Mongoose",
        "Performed API testing using Postman and optimized application performance",
        "Used Git/GitHub for version control in an Agile environment",
        "Participated in the complete SDLC from requirement analysis to deployment",
      ],
    },
    {
      id: 5,
      role: "Frontend Developer (Intern)",
      company: "Snippy Tech India Pvt. Ltd.",
      duration: "2024 (6 Months)",
      type: "Internship",
      current: false,
      description:
        "Built responsive web pages and improved UI/UX consistency across the product.",
      bullets: [
        "Built responsive web pages using HTML, CSS and JavaScript with cross-browser compatibility",
        "Improved UI/UX design and layout consistency across pages",
        "Gained hands-on experience in frontend development fundamentals",
      ],
    },
  ],
  experienceFallback:
    "Full Stack Developer with 2+ years of experience across product companies in Noida.",

  education: [
    {
      id: 1,
      degree: "Bachelor of Computer Applications (BCA)",
      college: "Glocal University, Uttar Pradesh",
      year: "2023 – 2026",
      board: "",
      // TODO: CGPA add karna hai
      cgpa: "",
      percentage: "",
      resultPending: true,
      details: "",
    },
    {
      id: 2,
      degree: "12th (PCB)",
      college: "Balika Inter College",
      year: "2023",
      board: "",
      cgpa: "",
      percentage: "69.8%",
      resultPending: false,
      details: "",
    },
    {
      id: 3,
      degree: "10th",
      college: "L.D. Convent School, G.B. Nagar",
      year: "2021",
      board: "",
      cgpa: "",
      percentage: "70%",
      resultPending: false,
      details: "",
    },
  ],

  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
};

export default portfolio;
