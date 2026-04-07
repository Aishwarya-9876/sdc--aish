const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Profile = require("./models/Profile");
const Project = require("./models/Project");
const Opportunity = require("./models/Opportunity");

dotenv.config();

const mongoUri =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/buildspace";

const profiles = [
  {
    name: "Aarav Mehta",
    title: "Frontend Developer",
    bio: "Focused on building polished React interfaces for student products.",
    skills: ["React", "JavaScript", "CSS", "Figma"],
    interests: ["UI/UX", "Hackathons", "Open Source"],
    projects: ["Campus Connect", "CodeCollab"],
    github: "https://github.com/aaravmehta",
    linkedin: "https://linkedin.com/in/aaravmehta"
  },
  {
    name: "Diya Nair",
    title: "MERN Stack Developer",
    bio: "Builds full-stack apps and loves team-based product sprints.",
    skills: ["Node.js", "Express", "MongoDB", "React"],
    interests: ["Web Apps", "Backend APIs", "Developer Communities"],
    projects: ["TaskFlow", "HackHub"],
    github: "https://github.com/diyanair",
    linkedin: "https://linkedin.com/in/diyanair"
  },
  {
    name: "Kabir Verma",
    title: "Full Stack Engineer",
    bio: "Enjoys solving product problems with scalable architecture.",
    skills: ["TypeScript", "React", "MongoDB", "REST APIs"],
    interests: ["SaaS", "Team Collaboration", "Mentoring"],
    projects: ["DevSprint", "StudySync"],
    github: "https://github.com/kabirverma",
    linkedin: "https://linkedin.com/in/kabirverma"
  }
];

const projects = [
  {
    name: "Hackathon Buddy Finder",
    description:
      "A matching platform that helps students discover teammates by skills and goals.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    owner: "Aarav Mehta",
    collaborators: ["Diya Nair"],
    status: "In Progress"
  },
  {
    name: "Open Source Starter Hub",
    description:
      "A curated board of beginner-friendly repositories with contribution guides.",
    techStack: ["React", "MongoDB", "REST API"],
    owner: "Kabir Verma",
    collaborators: ["Aarav Mehta", "Riya Patel"],
    status: "Planning"
  },
  {
    name: "Campus Skill Exchange",
    description:
      "Students post skills they can teach and find collaborators for mini projects.",
    techStack: ["React", "Express", "MongoDB"],
    owner: "Diya Nair",
    collaborators: ["Kabir Verma"],
    status: "Completed"
  }
];

const opportunities = [
  {
    title: "Need UI dev for AI hackathon project",
    type: "Looking for teammates",
    description:
      "Looking for a frontend teammate comfortable with React and modern CSS.",
    requiredSkills: ["React", "CSS", "UI/UX"],
    postedBy: "Aarav Mehta"
  },
  {
    title: "Hiring backend role for student startup MVP",
    type: "Hiring for project roles",
    description:
      "Seeking someone to design APIs and optimize MongoDB queries for MVP launch.",
    requiredSkills: ["Node.js", "Express", "MongoDB"],
    postedBy: "Diya Nair"
  },
  {
    title: "Team opening for Smart India Hackathon",
    type: "Hackathon team openings",
    description:
      "Need one full-stack member for final submission and deployment support.",
    requiredSkills: ["MERN", "Git", "Problem Solving"],
    postedBy: "Kabir Verma"
  }
];

async function seedDatabase() {
  await mongoose.connect(mongoUri);

  await Promise.all([
    Profile.deleteMany({}),
    Project.deleteMany({}),
    Opportunity.deleteMany({})
  ]);

  await Promise.all([
    Profile.insertMany(profiles),
    Project.insertMany(projects),
    Opportunity.insertMany(opportunities)
  ]);

  const [profileCount, projectCount, opportunityCount] = await Promise.all([
    Profile.countDocuments(),
    Project.countDocuments(),
    Opportunity.countDocuments()
  ]);

  console.log(
    `Seed complete: ${profileCount} profiles, ${projectCount} projects, ${opportunityCount} opportunities`
  );

  await mongoose.disconnect();
}

seedDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error.message);
    process.exit(1);
  });
