import { Fragment, useState } from "react";

const ToolLogo = ({ tool, className }) =>
  tool.Icon ? (
    <tool.Icon aria-hidden="true" className={`shrink-0 ${className}`} />
  ) : (
    <img
      src={tool.img}
      alt=""
      loading="lazy"
      decoding="async"
      className={`shrink-0 object-contain ${tool.isDark ? "brightness-0 invert" : ""} ${className}`}
    />
  );

const Toolkit = ({ groups, initialTool, onOpenReference }) => {
  const [selectedName, setSelectedName] = useState(initialTool);
  const selected = groups.flatMap((group) => group.tools).find((tool) => tool.name === selectedName);

  return (
    <div className="overflow-clip rounded-lg border border-gray-800 bg-[#0f111a]/90 shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-gray-800 bg-[#1a1b26] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="flex-1 text-center font-mono text-xs text-gray-400">swaraj@portfolio: ~/toolkit</span>
      </div>

      <div className="divide-y divide-gray-800">
        {groups.map((group) => (
          <div key={group.title} className="grid gap-x-6 gap-y-3 px-4 py-4 md:grid-cols-[7rem_minmax(0,1fr)] md:px-6">
            <h3 className="font-medium text-gray-400 md:pt-2.5">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <button
                  key={tool.name}
                  type="button"
                  aria-pressed={tool.name === selectedName}
                  onClick={() => setSelectedName(tool.name)}
                  className={`flex min-h-[44px] items-center gap-2 rounded-md border px-3 text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:text-base ${tool.name === selectedName
                    ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                    : "border-gray-700 bg-[#1a1b26] text-gray-200 hover:border-gray-500 hover:text-white"
                    }`}
                >
                  <ToolLogo tool={tool} className="h-5 w-5" />
                  {tool.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sticks to the bottom of the screen, so it stays in view next to the tool you tap on a phone */}
      <div aria-live="polite" className="sticky bottom-0 flex items-center gap-4 border-t-2 border-cyan-400 bg-[#12303d] px-4 py-4 md:min-h-[96px] md:px-6">
        <ToolLogo tool={selected} className="h-9 w-9 md:h-10 md:w-10" />
        <div className="min-w-0">
          <p>
            <span className="text-lg font-semibold text-white">{selected.name}</span>
            <span className="block text-sm text-gray-300 md:ml-3 md:inline">{selected.description}</span>
          </p>
          {selected.usedIn.length > 0 && (
            <p className="mt-1 text-sm text-gray-300 md:text-base">
              Used in:{" "}
              {selected.usedIn.map(({ label, href }, i) => (
                <Fragment key={label}>
                  {i > 0 && " · "}
                  {href ? (
                    <a
                      href={href}
                      onClick={onOpenReference}
                      className="rounded-sm py-1 text-cyan-300 underline decoration-cyan-300/50 underline-offset-4 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      {label}
                    </a>
                  ) : (
                    label
                  )}
                </Fragment>
              ))}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toolkit;
