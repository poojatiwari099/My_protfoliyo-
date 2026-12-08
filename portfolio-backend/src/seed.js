import "dotenv/config";
import connectDB from "./config/db.js";
import Project from "./models/Project.js";

const sampleProjects = [
  {
    title: "FarmacyKart",
    description:
      "Built a full stack pharmacy web application with product listing, search, cart and order flow. Backend APIs handle authentication, product management and order processing. Focused on responsive UI and secure data handling.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    // TODO: agar public repo hai to link
    githubUrl: "",
    liveUrl: "https://farmacykart.com/",
    image: "/images/farmacykart.jpg",
  },
  {
    title: "Elecmoon",
    description:
      "Developed a responsive website for browsing electronic products with clean catalog layout and enquiry or contact flow. Built REST APIs for product data and integrated them with the React frontend.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    githubUrl: "",
    liveUrl: "https://elecmoon.com/",
    image: "/images/elecmoon.jpg",
  },
  {
    title: "Edunyte",
    description:
      "Developed a full stack education web application with responsive pages and user-friendly navigation. Implemented backend APIs with JWT authentication and MongoDB based data management.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    githubUrl: "",
    liveUrl: "https://edunyte.com/",
    image: "/images/edunyte.jpg",
  },
  {
    title: "OSIT (SpeechGears)",
    description:
      "Worked on frontend and backend of the OSIT web application as part of my role at SpeechGears India. Built responsive UI and RESTful APIs with JWT-based authentication and MongoDB data handling.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    // company project, private
    githubUrl: "",
    liveUrl: "https://osit.speechgears.com/",
    image: "/images/osit.jpg",
  },
  {
    title: "Real Estate CRM",
    description:
      "Multi-tenant CRM for real estate teams to manage leads, employees, projects and Facebook Lead Ads integration with role-based access. Full stack CRM platform built with React 19 and Node.js/Express 5.",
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
    // company project, private
    githubUrl: "",
    liveUrl: "https://realtic.in/login",
    image: "/images/real-estate-crm.jpg",
  },
];

const seedProjects = async () => {
  try {
    await connectDB();

    await Project.deleteMany({});
    const created = await Project.insertMany(sampleProjects);

    console.log(`Seeded ${created.length} projects successfully.`);
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedProjects();
