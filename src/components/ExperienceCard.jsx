import DateLine from "./DateLine";

const ExperienceCard = ({ experience, onSelect, branchColor }) => (
  <div
    id={experience.id}
    className="relative w-full p-6 bg-gray-900/40 backdrop-blur-md border border-slate-700 rounded-lg shadow-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-cyan-500/50 group scroll-mt-28 target:border-cyan-400 target:ring-2 target:ring-cyan-400"
  >
    <div className="mb-3">
      <DateLine dates={experience.year} />
    </div>

    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors font-mono">
      {/* Stretched over the whole card, so the card opens from anywhere */}
      <button type="button" onClick={onSelect} className="text-left outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-cyan-400">
        {experience.title}
      </button>
    </h3>
    <p className="text-md text-gray-300 mb-1">{experience.company}</p>
    <p className="text-sm text-gray-400">{experience.country}</p>

    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-gray-700 pt-3 text-xs">
      <span className="text-gray-300">{experience.duration}</span>
      <span className="font-mono" style={{ color: branchColor }}>{experience.branch}</span>
    </div>
  </div>
);

export default ExperienceCard;
