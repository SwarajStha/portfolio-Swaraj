// src/components/Education.jsx

import { useState } from "react";
import EducationCard from "./EducationCard";
import EducationModal from "./EducationModal";
import Section from "./Section";

// MODIFICATION 1: Converted your single object into an array of objects.
// I've used your exact university data and added the new high school data.
const educationData = [
  {
    id: "masters",
    degree: "M.Sc. in Management & Digital Technology",
    university: "Technical University of Munich (Heilbronn Campus), Germany",
    logo: "/images/TUM.webp",
    dates: "October 2025",
    summaryAchievements: [
      { icon: "status", text: "2-Year Program" },
    ],
    coursesTitle: "Current Coursework",
    courses: [
      "Advanced Seminar Operations & Technology: Machine Learning",
      "Digital Finance",
      "Methods and Databases in Empirical Finance",
      "Campus Challenge: Successful Investing with AI and Large Language Models",
      "Marketing Research",
      "CEO Strategy Series",
      "Advanced Seminar Finance & Accounting: Current Research Topics in Empirical Capital Market Research",
      "Business Forecasting",
      "Business Process Management",
      "Foundations and Application of Generative AI",
      "Intelligent Scheduling: Algorithms, Complexity, and AI in Operations",
      "Advanced Seminar Finance & Accounting: Current Research Topics in Digital Finance",
      "Causal Data Science for Business Decision Making",
      "Extended Reality (XR) for Value Creation in Businesses",
      "Masterseminar Digital Transformation (Industry Partner: Bechtle)",
    ],
  },
  {
    id: "uni",
    degree: "Bachelor of Computing Science & Business Administration",
    university: "Saint Mary’s University, Halifax, Canada",
    logo: "/images/SMU.webp",
    dates: "September 2020 - May 2024",
    coop: "Co-operative Education Program",
    summaryAchievements: [
      { icon: "gpa", text: "High-Achievement GPA: 4.25 / 4.30" },
      { icon: "scholarship", text: "Recipient of 4 Major Scholarships" },
      { icon: "deansList", text: "Award of Academic Excellence" },
    ],
    detailedAchievements: [
      "Renewable International Entrance Scholarship – 2020, 2021, 2022, 2023",
      "Academic Achievement Scholarship Award – 2021-2022, 2022-2023",
      "MT&T Computing Science & Business Administration Scholarship Award – 2020-2021, 2022–2023, 2023-2024",
      "Faculty Union Scholarship for Academic Excellence – 2022-2023",
      "",
      "Dean’s List – 2020-2021, 2021-2022, 2022-2023",
    ],
    coursesTitle: "Relevant Coursework",
    courses: [
      "Software Engineering",
      "Data Structures & Algorithms",
      "Mobile App Development",
      "Internet Technologies & Web Programming",
      "Artificial Intelligence",
      "Digital Logic & Computer Architecture",
      "Principles of Programming Languages",
      "Applied Linear Algebra",
      "Management Information Systems",
      "Strategic Management",
      "Business Finance",
      "Planning & Control",
    ],
  },
  {
    id: "hs",
    degree: "High School Completion (A-Levels)",
    university: "Rato Bangala School, Lalitpur, Nepal",
    logo: "/images/RatoBangala.png",
    dates: "April 2007 - July 2019",
    summaryAchievements: [{ icon: "gpa", text: "Focus on STEM Curriculum" }],
    detailedAchievements: [
      "Graduated with A-Levels certification, equivalent to high school completion.",
      "Specialized in a science and technology-focused track.",
    ],
    coursesTitle: "Key Subjects",
    courses: [
      "Computer Science",
      "Mathematics",
      "Physics",
      "Business",
      "English Language",
    ],
  },
];

const Education = () => {
  // MODIFICATION 2: Added state to track WHICH education item is selected for the modal
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedEducation, setSelectedEducation] = useState(null);

  const handleOpenModal = (educationItem) => {
    setSelectedEducation(educationItem);
    setModalIsOpen(true);
  };

  const handleCloseModal = () => {
    setModalIsOpen(false);
    setTimeout(() => setSelectedEducation(null), 300);
  };

  return (
    <>
      <Section
        id="education"
        title="Education"
        intro="Degrees, awards and coursework, most recent first."
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {educationData.map((eduItem, index) => (
            <EducationCard
              key={eduItem.id}
              data={eduItem}
              onOpenModal={() => handleOpenModal(eduItem)}
              isFirst={index === 0}
              isLast={index === educationData.length - 1}
            />
          ))}
        </div>
      </Section>

      <EducationModal
        isOpen={modalIsOpen}
        onRequestClose={handleCloseModal}
        data={selectedEducation}
      />
    </>
  );
};

export default Education;
