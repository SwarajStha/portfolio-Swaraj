// src/components/Experience.jsx

import { useMemo, useState } from "react";
import ExperienceModal from "./ExperienceModal";
import { buildGraph } from "./gitgraph/buildGraph";
import GitGraphTimeline from "./gitgraph/GitGraphTimeline";
import Section from "./Section";

// Each role is a commit on its `branch`. Feature branches fork off main
// before their first role and merge back when their last role ends; the
// graph (lanes, forks, merges) is derived in gitgraph/buildGraph.js.
// `stack` names match toolGroups.js, which supplies the logos.

const experienceData = [
  {
    id: "role-sidestream",
    year: "May 2026 - Present",
    title: "Junior Fullstack Developer",
    duration: "Working Student",
    company: "SideStream GmbH",
    country: "Köln, Germany",
    branch: "main",
    stack: ["TypeScript", "Vue 3", "Nuxt", "Nitro (Node.js)", "tRPC", "Zod", "Prisma", "PostgreSQL", "GitHub Actions", "Claude Code"],
    details: [
      "Deliver weekly client-scoped features, fixes, and refactors on a production ERP for one of SideStream’s longest-running clients: 3–5 issues a week during regular semesters, and complete new workflows working full-time over the break.",
      {
        text: "Examples of features I built",
        items: [
          "Built transport cost control for external carriers: server-side detection of prices above a configurable tolerance, automatic follow-up tasks for management, and a weekly scheduled email of loss-making deliveries.",
          "Extended the AI-driven invoice-extraction pipeline with automatic duplicate detection and recurring-payment flagging, so confirmed recurring invoices now skip two manual review steps.",
        ],
      },
    ],
  },
  {
    id: "role-cbsa",
    year: "January 2024 - December 2024",
    title: "Database Developer",
    duration: "4 month Co-op + transitioned to termed position post-graduation",
    company: "Canada Border Services Agency (CBSA)",
    country: "Halifax, NS, Canada",
    branch: "main",
    stack: ["VBA", "SQL"],
    details: [
      "Built a database that cut the number of separate files staff worked with from 14 to 2, making data entry simpler and the data more reliable.",
      "Acted as the primary technical liaison across teams; created input screens, user manuals, queries, reports, and data visualizations so non-technical staff could use and trust the system.",
    ],
  },
  {
    id: "role-teaching-assistant",
    year: "September 2022 - April 2024",
    title: "Teaching Assistant - Programming & Problem Solving",
    duration: "3 Academic Semesters",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "feature/smu-academic",
    stack: ["Java"],
    details: [
      "Advanced Computer Programming and Problem-Solving (January 2024 – April 2024); Introduction to Computers and Programming (September 2023 – December 2023, September 2022 – December 2022)",
      "Helped students debug their Java code and evaluated their submissions, building the habit of quickly reading and fixing unfamiliar code.",
      "Marked submissions from 119 students across three terms (56 in 2022, 36 in 2023, 27 in 2024).",
    ],
  },
  {
    id: "role-smuworks",
    year: "May 2022 - December 2023",
    title: "SMUworks Program Administrator",
    duration: "Co-op + continued on part-time basis",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "main",
    stack: ["VBA"],
    details: [
      "Oversaw the program's 40+ funded positions each term, including mid-term assessments of grant recipients and student employees.",
      "Wrote custom Excel macros in VBA, mainly for calculations and for selecting records by complex criteria.",
      "Analyzed program data for trends and represented students on the SMUworks Steering Committee.",
    ],
  },
  {
    year: "August 2022 - April 2024",
    title: "Residence Assistant",
    duration: "2 Academic Years",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "feature/smu-residence",
    details: [
      "Kept 22–35 floor residents (mostly first-years) informed, organized community events, and mentored new student leaders.",
    ],
  },
  {
    year: "January 2023 - April 2023",
    title: "Teaching Assistant - Discrete Mathematics",
    duration: "1 Academic Semester",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "feature/smu-academic",
    details: [
      "Graded quizzes and assignments for 59 students and gave each of them feedback.",
      "Adjusted explanations to how each student approached a problem.",
    ],
  },
  {
    year: "September 2021 - April 2022",
    title: "Research Assistant (NSIE Project)",
    duration: "1 Academic Year",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "feature/smu-research",
    details: [
      "Social Sciences and Humanities Research Council COVID Partnership Engagement Grant NSIE Project",
      "Worked on a WIX site presenting the professor’s work, current projects and project teams.",
      "Organized raw interview data into categories, showing how much was usable and where more was needed.",
    ],
  },
  {
    year: "May 2021 - August 2021",
    title: "Research Intern (NSIS Project)",
    duration: "Summer Break term",
    company: "Saint Mary's University",
    country: "Halifax, NS, Canada",
    branch: "feature/smu-research",
    details: [
      "Nova Scotia International Student (NSIS) Project",
      "Sorted relevant research articles by theme and summarized the findings for each.",
      "Collected information on the research topic and edited a book chapter for a Sociology textbook.",
      "Helped write a training manual on scoping reviews, so students could run their own.",
    ],
  },
  {
    year: "April 2017 - June 2017",
    title: "Intern Photojournalist",
    duration: "3 Months",
    company: "MyRepública (New York Times Partner)",
    country: "Kathmandu, Nepal",
    branch: "main",
    details: [
      "Wrote and published three articles about photography in the newspaper's segment ‘My City.’",
      "Shot and provided photographs that supplemented other features and news stories in addition to publishing 5 photo stories in the ‘My City’ segment.",
      "Contributed to articles including the ones linked here:",
      // This is now an object with text and a link
      {
        text: "Published articles:",
        link: "https://myrepublica.nagariknetwork.com/author/2138/swaraj-shrestha",
      },
      {
        text: "Additional article:",
        link: "https://myrepublica.nagariknetwork.com/news/the-hands-that-feed-photo-feature",
      },
    ],
  },
];

const Experience = () => {
  const graph = useMemo(() => buildGraph(experienceData), []);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);

  const handleOpenModal = (experience) => {
    setSelectedExperience(experience);
    setModalIsOpen(true);
  };

  const handleCloseModal = () => {
    setModalIsOpen(false);
    setSelectedExperience(null);
  };

  return (
    <>
      <Section
        id="experience"
        title="Experience"
        intro="Where I've worked, newest first. Branches are roles I held alongside others."
      >
        <GitGraphTimeline graph={graph} onSelect={handleOpenModal} />
      </Section>

      <ExperienceModal
        isOpen={modalIsOpen}
        onRequestClose={handleCloseModal}
        experience={selectedExperience}
      />
    </>
  );
};

export default Experience;
