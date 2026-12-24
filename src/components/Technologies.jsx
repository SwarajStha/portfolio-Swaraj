import { FaRegCommentDots, FaRobot } from "react-icons/fa";
import Section from "./Section";
import Toolkit from "./Toolkit";
import tsIcon from "../assets/TypeScript.webp";
import jsIcon from "../assets/JavascriptV2.webp";
import pythonIcon from "../assets/Python.webp";
import sqlIcon from "../assets/database.webp";
import vbaIcon from "../assets/VBA.webp";
import kotlinIcon from "../assets/Kotlin.webp";
import javaIcon from "../assets/java.webp";
import vueIcon from "../assets/tech/Vue.svg";
import nuxtIcon from "../assets/tech/Nuxt.svg";
import reactIcon from "../assets/reactL.webp";
import trpcIcon from "../assets/tech/tRPC.svg";
import zodIcon from "../assets/tech/Zod.svg";
import fastapiIcon from "../assets/tech/FastAPI.svg";
import tailwindIcon from "../assets/TailwindV2.webp";
import htmlIcon from "../assets/html.webp";
import cssIcon from "../assets/css-3.webp";
import postgresIcon from "../assets/tech/PostgreSQL.svg";
import prismaIcon from "../assets/tech/Prisma.svg";
import pandasIcon from "../assets/tech/Pandas.svg";
import numpyIcon from "../assets/tech/NumPy.svg";
import sklearnIcon from "../assets/tech/scikit-learn.svg";
import claudeIcon from "../assets/tech/Claude.svg";
import claudeCodeIcon from "../assets/tech/ClaudeCode.svg";
import mcpIcon from "../assets/tech/MCP.svg";
import githubIcon from "../assets/github.webp";
import githubActionsIcon from "../assets/tech/GitHubActions.svg";
import dockerIcon from "../assets/Docker.webp";
import digitalOceanIcon from "../assets/DigitalOcean.webp";
import azureIcon from "../assets/Azure.webp";
import officeIcon from "../assets/office.webp";
import googleIcon from "../assets/google.webp";
import adobeIcon from "../assets/Adobe.webp";

const SIDESTREAM = { label: "SideStream (production ERP)", href: "#role-sidestream" };
const CBSA = { label: "Canada Border Services Agency", href: "#role-cbsa" };
const GTMAGENT = { label: "GTMAgent", href: "#proj_gtmagent" };
const INVESTING = { label: "Investing with AI", href: "#proj_invest_ai" };
const TIPPING_POINT = { label: "The Tipping Point (VR)", href: "#proj_virtually_done" };
const FINANCE_SEMINAR = { label: "Digital finance seminar at TUM (current)" };
const PORTFOLIO = { label: "This portfolio", href: "#proj3" };
const OTHER_PROJECTS = { label: "Most of my other projects" };

// `isDark` marks black logos, which are drawn light to stay visible.
// `usedIn` entries with an `href` link to the card with that id in Experience or Projects.
const toolGroups = [
  {
    title: "Languages",
    tools: [
      { name: "TypeScript", img: tsIcon, description: "Typed JavaScript, my daily language for full-stack work", usedIn: [SIDESTREAM, GTMAGENT] },
      { name: "JavaScript", img: jsIcon, description: "The language of the web", usedIn: [PORTFOLIO] },
      { name: "Python", img: pythonIcon, description: "Back ends, data work and machine learning", usedIn: [GTMAGENT, FINANCE_SEMINAR, INVESTING, { label: "PROMPTIST Reproduction", href: "#proj5" }, { label: "K-Planar Graph Minimizer", href: "#proj_kplanar" }] },
      { name: "SQL", img: sqlIcon, isDark: true, description: "Querying and managing relational databases", usedIn: [CBSA] },
      { name: "VBA", img: vbaIcon, description: "Automation inside MS Office", usedIn: [CBSA, { label: "SMUworks (automating Excel sheets)", href: "#role-smuworks" }] },
      { name: "Kotlin", img: kotlinIcon, description: "Native Android apps", usedIn: [{ label: "CourseNotes", href: "#proj1" }] },
      { name: "Java", img: javaIcon, description: "Object-oriented programming", usedIn: [{ label: "Main language of my bachelor's courses" }, { label: "Teaching assistant at Saint Mary's University", href: "#role-teaching-assistant" }] },
    ],
  },
  {
    title: "Web",
    tools: [
      { name: "Vue 3", img: vueIcon, description: "Reactive front ends", usedIn: [SIDESTREAM, GTMAGENT] },
      { name: "Nuxt", img: nuxtIcon, description: "Full-stack Vue framework with the Nitro server", usedIn: [SIDESTREAM] },
      { name: "React", img: reactIcon, description: "Component-based front ends", usedIn: [PORTFOLIO] },
      { name: "tRPC", img: trpcIcon, description: "End-to-end type-safe APIs", usedIn: [SIDESTREAM] },
      { name: "Zod", img: zodIcon, description: "Schema validation for TypeScript", usedIn: [SIDESTREAM] },
      { name: "FastAPI", img: fastapiIcon, description: "Python web APIs", usedIn: [GTMAGENT] },
      { name: "Tailwind CSS", img: tailwindIcon, description: "Utility-first styling", usedIn: [PORTFOLIO] },
      { name: "HTML", img: htmlIcon, description: "Page structure", usedIn: [PORTFOLIO] },
      { name: "CSS", img: cssIcon, description: "Styling and layout", usedIn: [PORTFOLIO] },
    ],
  },
  {
    title: "Data",
    tools: [
      { name: "PostgreSQL", img: postgresIcon, description: "Relational database for production apps", usedIn: [SIDESTREAM, GTMAGENT] },
      { name: "Prisma", img: prismaIcon, description: "Type-safe database access for TypeScript", usedIn: [SIDESTREAM] },
      { name: "Pandas", img: pandasIcon, description: "Data wrangling and analysis", usedIn: [INVESTING] },
      { name: "NumPy", img: numpyIcon, description: "Numerical computing", usedIn: [INVESTING] },
      { name: "scikit-learn", img: sklearnIcon, description: "Classical machine learning", usedIn: [GTMAGENT] },
    ],
  },
  {
    title: "AI",
    tools: [
      { name: "Claude API", img: claudeIcon, description: "LLM features built with the Anthropic SDK", usedIn: [GTMAGENT, FINANCE_SEMINAR] },
      { name: "Claude Code", img: claudeCodeIcon, description: "Agentic coding, part of my daily work", usedIn: [SIDESTREAM, TIPPING_POINT, OTHER_PROJECTS] },
      { name: "LLM agents", Icon: FaRobot, description: "Building agents that call tools, and working with them day to day", usedIn: [GTMAGENT, { label: "Current master's seminar project" }, { label: "Everyday project work with Claude Cowork" }] },
      { name: "Prompt engineering", Icon: FaRegCommentDots, description: "Designing and testing prompts", usedIn: [SIDESTREAM, GTMAGENT, INVESTING, OTHER_PROJECTS] },
      { name: "MCP", img: mcpIcon, description: "Connecting AI assistants to other tools, such as Unity", usedIn: [TIPPING_POINT] },
      { name: "pgvector", img: postgresIcon, description: "Vector similarity search inside PostgreSQL", usedIn: [GTMAGENT] },
    ],
  },
  {
    title: "Tools",
    tools: [
      { name: "GitHub", img: githubIcon, isDark: true, description: "Version control and code review", usedIn: [SIDESTREAM, { label: "All my projects" }] },
      { name: "GitHub Actions", img: githubActionsIcon, description: "Automated checks, builds and deployment", usedIn: [SIDESTREAM, GTMAGENT, TIPPING_POINT] },
      { name: "Docker", img: dockerIcon, description: "Containers for development and deployment", usedIn: [GTMAGENT] },
      { name: "DigitalOcean", img: digitalOceanIcon, description: "Hosting with automatic deployment", usedIn: [PORTFOLIO] },
      { name: "Azure", img: azureIcon, description: "Cloud platform, fundamentals level", usedIn: [] },
      { name: "MS Office", img: officeIcon, description: "Documents, spreadsheets and presentations", usedIn: [] },
      { name: "Google Suite", img: googleIcon, description: "Shared documents and collaboration", usedIn: [] },
      { name: "Adobe Suite", img: adobeIcon, description: "Photo editing and design", usedIn: [] },
    ],
  },
];

const Technologies = ({ onOpenReference }) => (
  <Section
    id="technologies"
    title="Technologies"
    intro="What I work with. Select a tool to see where I've used it."
  >
    <Toolkit groups={toolGroups} initialTool="Vue 3" onOpenReference={onOpenReference} />
  </Section>
);

export default Technologies;
