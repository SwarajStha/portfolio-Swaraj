import { FaExternalLinkAlt } from "react-icons/fa";
import DateLine from "./DateLine";
import DetailsWindow from "./DetailsWindow";
import { BRANCH_COLORS } from "./gitgraph/buildGraph";
import { findTool } from "./toolGroups";
import ToolLogo from "./ToolLogo";

const SIDE_BRANCH = "#a78bfa";

const StackChip = ({ name }) => {
  const tool = findTool(name);
  return (
    <li className="inline-flex items-center gap-2 rounded-md border border-gray-700 bg-[#1a1b26] px-2.5 py-1 text-sm text-gray-200">
      {tool && <ToolLogo tool={tool} className="h-4 w-4" />}
      {name}
    </li>
  );
};

/** A dot on the role's branch line, with its content beside it. */
const BranchPoint = ({ color, isStart = false, children }) => (
  <div className="relative pb-6 pl-[34px] sm:pl-[60px]">
    <span
      aria-hidden="true"
      className={`absolute bottom-0 left-2 w-0.5 ${isStart ? "top-2.5" : "top-0"}`}
      style={{ backgroundColor: color }}
    />
    <span
      aria-hidden="true"
      className={`absolute left-[3px] h-3 w-3 rounded-full ${isStart ? "top-1" : "top-[7px]"}`}
      style={{
        backgroundColor: color,
        boxShadow: `0 0 0 3px #0f111a${isStart ? `, 0 0 0 5px ${color}` : ""}`,
      }}
    />
    {children}
  </div>
);

const ForkCurve = ({ d, className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 30 28"
    preserveAspectRatio="none"
    className={`absolute left-2 h-7 w-[22px] sm:w-[30px] ${className}`}
  >
    <path d={d} fill="none" stroke={SIDE_BRANCH} strokeWidth="2" />
  </svg>
);

/** Items on a side branch that leaves the role's line and merges back into it. */
const SideBranch = ({ color, items }) => (
  <div className="relative -mt-6 pb-6 pt-7">
    <span aria-hidden="true" className="absolute inset-y-0 left-2 w-0.5" style={{ backgroundColor: color }} />
    <ForkCurve d="M1 0C1 16 29 12 29 28" className="top-0" />
    <span
      aria-hidden="true"
      className="absolute bottom-[27px] left-7 top-[27px] w-0.5 sm:left-9"
      style={{ backgroundColor: SIDE_BRANCH }}
    />
    <ForkCurve d="M29 0C29 16 1 12 1 28" className="bottom-0" />
    <ul>
      {items.map((item) => (
        <li key={item} className="relative pb-5 pl-[52px] leading-relaxed sm:pl-[60px]">
          <span
            aria-hidden="true"
            className="absolute left-6 top-2 h-2.5 w-2.5 rounded-full shadow-[0_0_0_3px_#0f111a] sm:left-8"
            style={{ backgroundColor: SIDE_BRANCH }}
          />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Detail = ({ detail, color }) => {
  if (typeof detail === "string") {
    return (
      <BranchPoint color={color}>
        <p className="leading-relaxed">{detail}</p>
      </BranchPoint>
    );
  }

  if (detail.items) {
    return (
      <>
        <BranchPoint color={color}>
          <h3 className="font-semibold leading-relaxed text-white">{detail.text}</h3>
        </BranchPoint>
        <SideBranch color={color} items={detail.items} />
      </>
    );
  }

  return (
    <BranchPoint color={color}>
      <a
        href={detail.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 leading-relaxed text-cyan-300 underline decoration-cyan-300/50 underline-offset-4 hover:text-white"
      >
        {detail.text}
        <FaExternalLinkAlt size={12} aria-hidden="true" />
      </a>
    </BranchPoint>
  );
};

const ExperienceModal = ({ isOpen, onRequestClose, experience }) => {
  if (!experience) return null;

  const color = BRANCH_COLORS[experience.branch];

  return (
    <DetailsWindow
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      label={`${experience.title}, ${experience.company}`}
      barText={experience.branch}
      barColor={color}
    >
      <div className="px-4 pt-6 sm:px-7">
        <BranchPoint color={color} isStart>
          <DateLine dates={experience.year} />
          <h2 className="mt-1 text-2xl font-bold leading-tight text-white sm:text-[1.75rem]">{experience.title}</h2>
          <p className="mt-1 text-lg text-gray-200">{experience.company}</p>
          <p className="text-sm text-gray-400">{experience.country} · {experience.duration}</p>
          {experience.stack && (
            <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-2">
              {experience.stack.map((name) => <StackChip key={name} name={name} />)}
            </ul>
          )}
        </BranchPoint>

        {experience.details.map((detail) => (
          <Detail key={typeof detail === "string" ? detail : detail.text} detail={detail} color={color} />
        ))}

        <div
          aria-hidden="true"
          className="ml-2 h-6 w-0.5"
          style={{ background: `linear-gradient(${color}, transparent)` }}
        />
      </div>
    </DetailsWindow>
  );
};

export default ExperienceModal;
