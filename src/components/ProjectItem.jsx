// Status shown in the card footer: real project state, never a build badge
const STATUS = {
  "complete": { label: "Complete", dot: "bg-cyan-400", text: "text-cyan-300" },
  "in-progress": { label: "In progress", dot: "bg-amber-400", text: "text-amber-300" },
  "ongoing": { label: "Ongoing", dot: "bg-green-400", text: "text-green-300" },
};

const ProjectItem = ({ id, title, img, tech, categories, period, status, onSelect, onShowFeatured }) => {
  const state = STATUS[status];
  return (
    <div
      id={id}
      className="group relative w-full bg-[#0f111a]/90 backdrop-blur-md rounded-lg shadow-xl shadow-gray-900 border border-gray-800 overflow-hidden cursor-pointer transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] flex flex-col scroll-mt-28 target:border-cyan-400 target:ring-2 target:ring-cyan-400"
    >
      <div className="flex min-h-[42px] items-center justify-between gap-3 border-b border-gray-800 bg-[#1a1b26] px-4 py-2 transition-colors group-hover:bg-[#1f2937]">
        <span className="text-sm text-gray-300">{categories.join(" · ")}</span>
        {onShowFeatured && (
          <button
            type="button"
            onClick={onShowFeatured}
            title="Show in the featured showcase"
            className="relative z-10 rounded border border-yellow-400/40 bg-yellow-400/10 px-2 py-0.5 text-xs text-yellow-300 transition-colors hover:bg-yellow-400/20"
          >
            ★ Featured ↑
          </button>
        )}
      </div>

      {/* Main Content (Image & Overlay) */}
      <div className="relative h-48 md:h-56 w-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src={img}
          alt={title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f111a] via-[#0f111a]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

        {/* Center Prompt on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-black/70 backdrop-blur-sm text-cyan-400 px-4 py-2 rounded border border-cyan-500/30 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
            View project
          </span>
        </div>
      </div>

      {/* Info Footer */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-200 group-hover:text-cyan-400 transition-colors font-mono mb-2">
            {/* Stretched over the whole card, so the card opens from anywhere */}
            <button type="button" onClick={onSelect} className="block w-full truncate text-left outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-cyan-400">
              {title}
            </button>
          </h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {tech?.slice(0, 3).map((t, i) => (
              <span key={i} className="text-xs text-gray-400 border border-gray-700 px-2 py-0.5 rounded group-hover:border-gray-600">
                {t}
              </span>
            ))}
            {tech?.length > 3 && <span className="text-xs text-gray-400">+{tech.length - 3}</span>}
          </div>
        </div>

        {(period || state) && (
          <div className="pt-3 border-t border-gray-800 flex justify-between items-center gap-3 text-xs font-mono">
            <span className="text-gray-300">{period}</span>
            {state && (
              <span className={`flex items-center gap-1.5 ${state.text}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${state.dot}`} aria-hidden="true"></span>
                {state.label}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectItem;
