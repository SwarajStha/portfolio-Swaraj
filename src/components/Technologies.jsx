import { useState } from "react";
import TerminalProficiency from "./TerminalProficiency";
import vueIcon from "../assets/tech/Vue.svg";
import nuxtIcon from "../assets/tech/Nuxt.svg";
import trpcIcon from "../assets/tech/tRPC.svg";
import zodIcon from "../assets/tech/Zod.svg";
import prismaIcon from "../assets/tech/Prisma.svg";
import fastapiIcon from "../assets/tech/FastAPI.svg";
import numpyIcon from "../assets/tech/NumPy.svg";
import pandasIcon from "../assets/tech/Pandas.svg";
import sklearnIcon from "../assets/tech/scikit-learn.svg";
import claudeIcon from "../assets/tech/Claude.svg";
import claudeCodeIcon from "../assets/tech/ClaudeCode.svg";
import mcpIcon from "../assets/tech/MCP.svg";
import postgresIcon from "../assets/tech/PostgreSQL.svg";
import githubActionsIcon from "../assets/tech/GitHubActions.svg";


const techSections = [
  {
    title: "Technologies I am proficient with",
    technologies: [
      {
        name: "Python",
        icon: "/images/Python.webp",
        description: "Versatile for backend and data science.",
        proficiency: 90,
        date: "Jan 10 2020",
      },
      {
        name: "TypeScript",
        icon: "/images/TypeScript.webp",
        description: "Typed JavaScript; my daily language for full-stack work.",
        proficiency: 85,
        date: "May 15 2022",
      },
      {
        name: "React",
        icon: "/images/reactL.webp",
        description: "Front-end apps, including this site.",
        proficiency: 90,
        date: "Mar 15 2021",
      },
      {
        name: "JavaScript",
        icon: "/images/JavascriptV2.webp",
        description: "The language of the web.",
        proficiency: 80,
        date: "Sep 14 2016",
      },
      {
        name: "SQL",
        icon: "/images/database.webp",
        description: "Managing and querying relational databases.",
        proficiency: 85,
        date: "Mar 05 2018",
      },
      {
        name: "VBA",
        icon: "/images/VBA.webp",
        description: "Embedded within MS Office applications.",
        proficiency: 75,
        date: "Feb 10 2020",
      },
      {
        name: "HTML",
        icon: "/images/html.webp",
        description: "The skeleton of all web pages.",
        proficiency: 80,
        date: "Jun 10 2015",
      },
      {
        name: "CSS",
        icon: "/images/css-3.webp",
        description: "Styling and designing web content.",
        proficiency: 90,
        date: "Jul 22 2015",
      },
    ],
  },
  {
    title: "I have experience with",
    technologies: [
      {
        name: "Kotlin",
        icon: "/images/Kotlin.webp",
        description: "Modern language for Android development.",
        proficiency: 75,
        date: "Jun 20 2021",
      },
      {
        name: "Java",
        icon: "/images/java.png",
        description: "Object-oriented programming; helped students debug it as a TA.",
        proficiency: 75,
        date: "Sep 01 2020",
      },
      {
        name: "VB.NET",
        icon: "/images/VB.webp",
        description: "Object-oriented language on the .NET Framework.",
        proficiency: 65,
        date: "Nov 12 2017",
      },
    ],
  },
  {
    title: "Frameworks I have worked with",
    technologies: [
      {
        name: "Vue 3",
        icon: vueIcon,
        description: "Progressive framework for reactive front-ends.",
        proficiency: 85,
        date: "May 04 2026",
      },
      {
        name: "Nuxt",
        icon: nuxtIcon,
        description: "Full-stack Vue framework with the Nitro server.",
        proficiency: 75,
        date: "May 04 2026",
      },
      {
        name: "tRPC",
        icon: trpcIcon,
        description: "End-to-end type-safe APIs for TypeScript.",
        proficiency: 75,
        date: "May 04 2026",
      },
      {
        name: "Zod",
        icon: zodIcon,
        description: "TypeScript-first schema validation.",
        proficiency: 75,
        date: "May 04 2026",
      },
      {
        name: "Prisma",
        icon: prismaIcon,
        description: "Type-safe ORM for Node.js and TypeScript.",
        proficiency: 75,
        date: "May 04 2026",
      },
      {
        name: "FastAPI",
        icon: fastapiIcon,
        description: "High-performance Python web APIs.",
        proficiency: 70,
        date: "May 11 2026",
      },
      {
        name: "Tailwind CSS",
        icon: "/images/TailwindV2.webp",
        description: "A utility-first CSS framework.",
        proficiency: 95,
        date: "Apr 05 2022",
      },
    ],
  },
  {
    title: "Data & ML libraries I use",
    technologies: [
      {
        name: "NumPy",
        icon: numpyIcon,
        description: "Numerical computing with arrays in Python.",
        proficiency: 80,
        date: "May 10 2023",
      },
      {
        name: "Pandas",
        icon: pandasIcon,
        description: "Data wrangling and analysis in Python.",
        proficiency: 85,
        date: "Oct 20 2025",
      },
      {
        name: "scikit-learn",
        icon: sklearnIcon,
        description: "Classical machine learning in Python.",
        proficiency: 70,
        date: "May 18 2026",
      },
    ],
  },
  {
    title: "AI / LLM",
    technologies: [
      {
        name: "Claude API",
        icon: claudeIcon,
        description: "Building LLM features with the Anthropic SDK.",
        proficiency: 85,
        date: "May 11 2026",
      },
      {
        name: "LLM Agents & Tool Use",
        icon: null,
        description: "Streaming, resumable agents that call tools.",
        proficiency: 80,
        date: "May 18 2026",
      },
      {
        name: "MCP",
        icon: mcpIcon,
        description: "Model Context Protocol servers and clients.",
        proficiency: 70,
        date: "Jun 01 2026",
      },
      {
        name: "Prompt Engineering",
        icon: null,
        description: "Persona- and regime-based prompt design.",
        proficiency: 85,
        date: "Oct 20 2025",
      },
      {
        name: "pgvector Embeddings",
        icon: postgresIcon,
        description: "Vector similarity search inside PostgreSQL.",
        proficiency: 70,
        date: "May 18 2026",
      },
      {
        name: "Claude Code",
        icon: claudeCodeIcon,
        description: "Agentic coding in the terminal and IDE.",
        proficiency: 85,
        date: "May 04 2026",
      },
    ],
  },
  {
    title: "Productivity tools I use",
    technologies: [
      {
        name: "MS Office",
        icon: "/images/office.webp",
        description: "Suite of productivity applications.",
        proficiency: 95,
        date: "Jan 15 2012",
      },
      {
        name: "Google Suite",
        icon: "/images/google.webp",
        description: "Cloud-based collaboration tools.",
        proficiency: 95,
        date: "May 05 2014",
      },
      {
        name: "Adobe Suite",
        icon: "/images/Adobe.webp",
        description: "Creative design software suite.",
        proficiency: 85,
        date: "Aug 10 2013",
      },
      {
        name: "GitHub",
        icon: "/images/github.webp",
        description: "Version control and collaboration.",
        proficiency: 90,
        date: "Jan 20 2020",
      },
      {
        name: "GitHub Actions",
        icon: githubActionsIcon,
        description: "CI/CD workflows for testing and deployment.",
        proficiency: 70,
        date: "May 11 2026",
      },
      {
        name: "PostgreSQL",
        icon: postgresIcon,
        description: "Relational database for production apps.",
        proficiency: 80,
        date: "May 04 2026",
      },
      {
        name: "Docker",
        icon: "/images/Docker.webp",
        description: "Containerization platform.",
        proficiency: 75,
        date: "Sep 05 2022",
      },
      {
        name: "Digital Ocean",
        icon: "/images/DigitalOcean.webp",
        description: "Cloud infrastructure provider.",
        proficiency: 80,
        date: "Oct 12 2022",
      },
      {
        name: "Kubernetes",
        icon: "/images/Kubernetes.webp",
        description: "Container orchestration platform.",
        proficiency: 65,
        date: "Nov 20 2023",
      },
    ],
  },
  {
    title: "OS I have worked with",
    technologies: [
      {
        name: "Windows",
        icon: "/images/windows.webp",
        description: "The world's most popular desktop OS.",
        proficiency: 95,
        date: "Feb 20 2012",
      },
      {
        name: "Linux",
        icon: "/images/linux.webp",
        description: "The open-source operating system.",
        proficiency: 65,
        date: "Mar 10 2020",
      },
    ],
  },
  {
    title: "Cloud Platform (Fundamentals)",
    technologies: [
      {
        name: "Azure",
        icon: "/images/Azure.webp",
        description: "Microsoft's cloud computing platform.",
        proficiency: 55,
        date: "Jul 15 2023",
      },
    ],
  },
];

// Category key shown in the terminal for each section (order = render order)
const sectionCategories = [
  ["Technologies I am proficient with", "proficient"],
  ["I have experience with", "experience"],
  ["Frameworks I have worked with", "framework"],
  ["Data & ML libraries I use", "data"],
  ["AI / LLM", "ai"],
  ["Productivity tools I use", "tools"],
  ["OS I have worked with", "os"],
  ["Cloud Platform (Fundamentals)", "cloud"],
];

// Hand-drawn style annotation used for the Drag / Expand / Collapse hints
const Annotation = ({ label, className = "", style, textClass, textStyle, svgSize, path, markerId, onClick }) => (
  <div
    aria-hidden="true"
    className={`absolute z-40 hidden md:block pointer-events-none ${className}`}
    style={style}
  >
    <span
      className={`text-yellow-400 block -rotate-12 text-center ${onClick ? "pointer-events-auto cursor-pointer" : ""} ${textClass}`}
      style={{ fontFamily: '"Patrick Hand", cursive', ...textStyle }}
      onClick={onClick}
    >
      {label}
    </span>
    <svg width={svgSize[0]} height={svgSize[1]} viewBox={`0 0 ${svgSize[0]} ${svgSize[1]}`} className="opacity-80 pointer-events-none">
      <path
        d={path}
        stroke="#FACC15"
        strokeWidth="3"
        fill="none"
        markerEnd={`url(#${markerId})`}
        style={{ filter: "drop-shadow(0 0 5px rgba(250, 204, 21, 0.5))" }}
      />
      <defs>
        <marker id={markerId} markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#FACC15" />
        </marker>
      </defs>
    </svg>
  </div>
);

const Technologies = () => {
  // The terminal starts collapsed; the visitor expands it on demand
  const [isCollapsed, setIsCollapsed] = useState(true);

  const terminalData = sectionCategories.map(([title, category]) => ({
    ...techSections.find((s) => s.title === title),
    category,
  }));

  return (
    <>
      <div id="technologies" className="bg-white/40 pt-5 pb-0">
        <div
          className="w-full py-12 text-white"
          style={{
            backgroundImage:
              "radial-gradient(circle at top right, #f9731699, #7c2d1299, #112240CC)",
          }}
        >
          <div className="max-w-[1240px] mx-auto">
            <div className="text-center mb-16 px-4">
              <h2 className="text-4xl md:text-5xl font-bold inline-block border-b-4 border-cyan-400 pb-2">
                TECHNOLOGIES
              </h2>
            </div>

            <div className="px-4">
              <div className="relative max-w-[900px] mx-auto">
                {/* Drag Indicator */}
                <Annotation
                  label="Drag"
                  style={{ top: "-105px", right: "0px" }}
                  textClass="text-4xl mb-2"
                  textStyle={{ marginLeft: "60px", transform: "translate(30px, 60px)" }}
                  svgSize={[150, 100]}
                  path="M 120 10 Q 80 10 20 80"
                  markerId="arrowhead"
                />

                {isCollapsed ? (
                  /* Expand Indicator (collapsed state) - larger, points at the yellow button */
                  <Annotation
                    label="Click to expand"
                    style={{ top: "-150px", left: "-40px" }}
                    textClass="text-5xl mb-1 whitespace-nowrap"
                    textStyle={{ transform: "translate(-10px, 10px)" }}
                    svgSize={[140, 120]}
                    path="M 20 15 Q 80 40 87 108"
                    markerId="arrowhead-expand"
                    onClick={() => setIsCollapsed(false)}
                  />
                ) : (
                  /* Collapse Indicator (expanded state) */
                  <Annotation
                    label="Collapse"
                    style={{ top: "-110px", left: "-5px" }}
                    textClass="text-3xl mb-1"
                    textStyle={{ transform: "translate(-10px, 10px)" }}
                    svgSize={[100, 90]}
                    path="M 10 20 Q 45 30 52 80"
                    markerId="arrowhead-collapse"
                    onClick={() => setIsCollapsed(true)}
                  />
                )}

                <TerminalProficiency
                  title="Terminal"
                  isCollapsed={isCollapsed}
                  onToggleCollapse={() => setIsCollapsed((c) => !c)}
                  bgColors={{
                    proficient: "text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.9)]",
                    experience: "text-blue-400 drop-shadow-[0_0_5px_rgba(96,165,250,0.9)]",
                    framework: "text-purple-400 drop-shadow-[0_0_5px_rgba(192,132,252,0.9)]",
                    data: "text-pink-400 drop-shadow-[0_0_5px_rgba(244,114,182,0.9)]",
                    ai: "text-amber-300 drop-shadow-[0_0_5px_rgba(252,211,77,0.9)]",
                    tools: "text-orange-400 drop-shadow-[0_0_5px_rgba(251,146,60,0.9)]",
                    os: "text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.9)]",
                    cloud: "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.9)]",
                  }}
                  data={terminalData}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Technologies;
