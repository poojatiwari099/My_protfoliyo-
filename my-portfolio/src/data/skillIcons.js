import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNpm,
  SiPm2,
  SiPostman,
  SiReact,
  SiReactquery,
  SiRedux,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVscodium,
} from "react-icons/si";

/** Official brand colors for hover state */
export const skillBrandColors = {
  "JavaScript (ES6+)": "#F7DF1E",
  TypeScript: "#3178C6",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  "React.js": "#61DAFB",
  "Next.js": "#FFFFFF",
  "React Native": "#61DAFB",
  "Tailwind CSS": "#06B6D4",
  "Redux Toolkit": "#764ABC",
  "React Query": "#FF4154",
  "Node.js": "#339933",
  "Express.js": "#FFFFFF",
  "RESTful API Development": "#FFB547",
  "JWT Authentication": "#FFFFFF",
  MongoDB: "#47A248",
  MySQL: "#4479A1",
  Mongoose: "#880000",
  Git: "#F05032",
  GitHub: "#FFFFFF",
  Postman: "#FF6C37",
  "VS Code": "#007ACC",
  NPM: "#CB3837",
  Docker: "#2496ED",
  "VPS Deployment": "#FFB547",
  PM2: "#2B037A",
  Nginx: "#009639",
  Render: "#46E3B7",
  Vercel: "#FFFFFF",
};

/** One-line blurbs for featured cards */
export const skillBlurbs = {
  "JavaScript (ES6+)": "Core language for app logic and interactivity",
  TypeScript: "Typed JavaScript for safer, scalable codebases",
  HTML5: "Semantic markup for accessible web pages",
  CSS3: "Layout, motion, and responsive styling",
  "React.js": "Core UI library for component-driven interfaces",
  "Next.js": "React framework for routing and production apps",
  "React Native": "Cross-platform mobile apps with React",
  "Tailwind CSS": "Utility-first styling for fast UI shipping",
  "Redux Toolkit": "Predictable client state management",
  "React Query": "Server-state fetching, cache, and sync",
  "Node.js": "JavaScript runtime for backend services",
  "Express.js": "Lightweight framework for REST APIs",
  "RESTful API Development": "Clean, versioned HTTP API design",
  "JWT Authentication": "Secure token-based auth and authorization",
  MongoDB: "Flexible document database for product data",
  MySQL: "Relational database for structured records",
  Mongoose: "Schema modeling and MongoDB ODM",
  Git: "Source control for collaborative delivery",
  GitHub: "Code hosting, reviews, and CI workflows",
  Postman: "API testing and collection workflows",
  "VS Code": "Primary editor for day-to-day development",
  NPM: "Package management for JS tooling",
  Docker: "Containerized builds and environments",
  "VPS Deployment": "Production servers and release ops",
  PM2: "Process management for Node apps",
  Nginx: "Reverse proxy and static delivery",
  Render: "Cloud hosting for web services",
  Vercel: "Frontend deploys and previews",
  "Responsive Web Design": "Layouts that adapt across devices",
  "API Integration": "Connecting third-party and internal APIs",
  "CRUD Operations": "Create, read, update, delete data flows",
  Debugging: "Tracing issues across UI and APIs",
  "Performance Optimization": "Faster loads and smoother UX",
  "Agile/Scrum": "Iterative delivery with the team",
  SDLC: "End-to-end software delivery practices",
};

/**
 * Map portfolio skill names → Simple Icons components.
 * Missing icons fall back to initials in SkillCard.
 */
export const skillIconMap = {
  "JavaScript (ES6+)": SiJavascript,
  TypeScript: SiTypescript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "React Native": SiReact,
  "Tailwind CSS": SiTailwindcss,
  "Redux Toolkit": SiRedux,
  "React Query": SiReactquery,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "JWT Authentication": SiJsonwebtokens,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  "VS Code": SiVscodium,
  NPM: SiNpm,
  Docker: SiDocker,
  PM2: SiPm2,
  Nginx: SiNginx,
  Render: SiRender,
  Vercel: SiVercel,
};

export function getSkillIcon(name) {
  return skillIconMap[name] || null;
}

export function getSkillBlurb(name) {
  return skillBlurbs[name] || "Production-ready skill from my daily stack";
}

export function getSkillBrandColor(name) {
  return skillBrandColors[name] || "var(--primary)";
}
