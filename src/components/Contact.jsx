// src/components/Contact.jsx

import { useRef, useState } from 'react';

const contactLinks = [
  { key: "email", text: "swarajshrestha@gmail.com", href: "mailto:swarajshrestha@gmail.com" },
  { key: "github", text: "github.com/SwarajStha", href: "https://github.com/SwarajStha" },
  { key: "linkedin", text: "linkedin.com/in/swaraj-shrestha", href: "https://www.linkedin.com/in/swaraj-shrestha/" },
];

const tabs = [
  { id: "about", label: "about_me.md", icon: "M↓", iconClass: "text-blue-400" },
  { id: "contact", label: "contact.json", icon: "{}", iconClass: "text-yellow-400" },
];

const Contact = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [hasOpenedContact, setHasOpenedContact] = useState(false);
  const tabRefs = useRef({});

  const selectTab = (id) => {
    setActiveTab(id);
    if (id === "contact") setHasOpenedContact(true);
  };

  const onTabKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const otherId = activeTab === "about" ? "contact" : "about";
    selectTab(otherId);
    tabRefs.current[otherId]?.focus();
  };

  return (
    <div id="about" className="bg-white/40 pt-5 pb-10">
      <div
        className="w-full py-12 text-white"
        style={{
          backgroundImage:
            "radial-gradient(circle at top right, rgb(76, 83, 96) 5%, rgba(201, 201, 201, 0.6), rgba(255, 255, 255, 0.6))",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h2 className="pt-10 text-white text-4xl md:text-5xl font-bold inline-block border-b-4 border-cyan-400 pb-2">
            ABOUT
          </h2>

          <div className="relative flex flex-col items-center justify-center w-full pt-8 font-mono">

            {/* Main IDE Window (Bio + Form) */}
            <div className="w-full max-w-[1240px] flex flex-col min-h-[800px] bg-[#1e1e1e] border border-gray-700 rounded-lg shadow-2xl overflow-hidden relative z-10">

              {/* IDE Header/Toolbar */}
              <div className="bg-[#252526] p-2 flex items-center justify-between gap-4 border-b border-[#3e3e42]">
                <div className="flex items-center gap-4 text-gray-400 text-sm">
                  <span className="cursor-pointer hover:text-white flex items-center gap-1"><span className="text-blue-400">☰</span> File</span>
                  <span className="cursor-pointer hover:text-white">Edit</span>
                  <span className="cursor-pointer hover:text-white">Selection</span>
                  <span className="cursor-pointer hover:text-white">View</span>
                  <span className="cursor-pointer hover:text-white">Go</span>
                  <span className="cursor-pointer hover:text-white">Run</span>
                  <span className="hidden sm:inline cursor-pointer hover:text-white">Terminal</span>
                  <span className="hidden sm:inline cursor-pointer hover:text-white">Help</span>
                </div>
                <div className="hidden md:block whitespace-nowrap text-xs text-gray-500 font-mono">portfolio-swaraj - Visual Studio Code</div>
              </div>

              {/* Tab Bar */}
              <div role="tablist" aria-label="Editor files" className="bg-[#2d2d2d] flex text-sm text-gray-400 overflow-x-auto" onKeyDown={onTabKeyDown}>
                {tabs.map(({ id, label, icon, iconClass }) => {
                  const selected = id === activeTab;
                  return (
                    <button
                      key={id}
                      ref={(el) => (tabRefs.current[id] = el)}
                      type="button"
                      role="tab"
                      id={`about-tab-${id}`}
                      aria-selected={selected}
                      aria-controls="about-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectTab(id)}
                      className={`flex items-center gap-2 px-3 sm:px-4 py-2 min-w-fit border-t-2 border-r border-r-[#3e3e42] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-400 ${selected
                        ? "bg-[#1e1e1e] border-t-cyan-400 text-white"
                        : "border-t-transparent hover:bg-[#37373d] hover:text-white"
                        }`}
                    >
                      <span aria-hidden="true" className={iconClass}>{icon}</span>
                      {label}
                      {/* Like VS Code's unsaved-changes dot: marks the tab until it is opened */}
                      <span aria-hidden="true" className="sm:ml-2 flex w-3 items-center justify-center">
                        {id === "contact" && !hasOpenedContact ? (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute h-full w-full rounded-full bg-cyan-400 opacity-60 motion-safe:animate-ping" />
                            <span className="relative h-full w-full rounded-full bg-cyan-400" />
                          </span>
                        ) : "×"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Editor Content Area */}
              <div className="flex-1 p-4 md:p-8 overflow-y-auto font-mono text-sm md:text-base leading-relaxed bg-[#1e1e1e] text-gray-300">
                <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] h-full">
                  {/* Line Numbers */}
                  <div className="hidden md:flex flex-col text-right pr-4 text-gray-600 select-none border-r border-[#3e3e42] mr-4 font-mono text-sm leading-8">
                    {[...Array(30)].map((_, i) => <span key={i}>{i + 1}</span>)}
                  </div>

                  {/* Code Content */}
                  <div className="min-w-0 w-full space-y-8 pt-2">
                    <div id="about-panel" role="tabpanel" aria-labelledby={`about-tab-${activeTab}`}>
                      {activeTab === "about" ? (
                        <div className="flex flex-col gap-6 min-[560px]:flex-row min-[560px]:items-start lg:gap-10">
                          <img
                            loading="lazy"
                            decoding="async"
                            src="images/Profile.webp"
                            alt="Swaraj Shrestha"
                            className="mx-auto w-[220px] shrink-0 rounded border border-[#3e3e42] min-[560px]:mx-0 min-[560px]:w-[180px] md:w-[240px] lg:w-[320px]"
                          />
                          <div className="min-w-0">
                            <p className="text-gray-400 mb-4">// <span className="text-green-600">Bio.js</span> - Swaraj Shrestha</p>
                            <p>
                              <span className="text-blue-400">const</span> <span className="text-yellow-300">swaraj</span> = <span className="text-blue-400">new</span> <span className="text-green-400">Developer</span>({`{`}
                              <br />
                              &nbsp;&nbsp;<span className="text-cyan-300">education</span>: [<span className="text-orange-300">"Management & Digital Technology"</span>],
                              <br />
                              <br />
                              &nbsp;&nbsp;<span className="text-cyan-300">experience</span>: <span className="text-orange-300">"SideStream (Fullstack Dev), CBSA (Database Dev), SMU (TA)"</span>,
                              <br />
                              &nbsp;&nbsp;<span className="text-cyan-300">passion</span>: <span className="text-orange-300">"Turning manual processes into simple tools"</span>
                              <br />
                              {`}`});
                            </p>
                            <br />
                            <p className="text-gray-400">// Highlights from config.json</p>
                            <div className="text-purple-300">
                              swaraj.<span className="text-yellow-300">getSkills</span>().<span className="text-yellow-300">forEach</span>(skill ={`>`} console.<span className="text-yellow-300">log</span>(skill));
                            </div>
                            <div className="mt-2 pl-4 border-l-2 border-gray-700 text-gray-400 text-xs italic">
                              {`> "Cut 14 files down to 2 at CBSA"`}<br />
                              {`> "Led a 7-person team building GTMAgent"`}<br />
                              {`> "Ran Stable Diffusion on a 6 GB laptop GPU"`}<br />
                              {`> "Ships features to a production ERP every week"`}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="text-gray-400 mb-4">// You found it. The quickest ways to reach me:</p>
                          <p>{`{`}</p>
                          <ul className="space-y-2 pl-4">
                            {contactLinks.map(({ key, text, href }, i) => (
                              <li key={key} className="break-words">
                                <span className="text-cyan-300">"{key}"</span>:{" "}
                                <a
                                  href={href}
                                  {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
                                  className="text-orange-300 underline decoration-orange-300/40 underline-offset-4 hover:text-orange-200 hover:decoration-orange-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                                >
                                  "{text}"
                                  {href.startsWith("https") && <span className="sr-only"> (opens in a new tab)</span>}
                                </a>
                                {i < contactLinks.length - 1 && ","}
                              </li>
                            ))}
                          </ul>
                          <p>{`}`}</p>
                        </div>
                      )}
                    </div>

                    {/* Contact Form as JSON Object */}
                    <div className="pt-8 border-t border-[#3e3e42]">
                      <p className="text-gray-400 mb-6">// <span className="text-yellow-500">contact.json</span> - Send a message</p>

                      <form
                        action="https://getform.io/f/917849d1-d8a5-4201-938c-fdf49f62eef8"
                        method="POST"
                        className="w-full grid gap-6"
                      >
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="flex flex-col">
                            <label htmlFor="contact-name" className="text-cyan-300 mb-1">"name": <span aria-hidden="true" className="text-white">value,</span></label>
                            <input type="text" id="contact-name" name="name" className="bg-[#2d2d2d] border border-gray-600 rounded p-2 text-orange-300 focus:border-cyan-400 outline-none font-mono" placeholder="<input-string>" />
                          </div>
                          <div className="flex flex-col">
                            <label htmlFor="contact-phone" className="text-cyan-300 mb-1">"phone": <span aria-hidden="true" className="text-white">value,</span></label>
                            <input type="text" id="contact-phone" name="phone" className="bg-[#2d2d2d] border border-gray-600 rounded p-2 text-orange-300 focus:border-cyan-400 outline-none font-mono" placeholder="<input-string>" />
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <label htmlFor="contact-email" className="text-cyan-300 mb-1">"email": <span aria-hidden="true" className="text-white">value,</span></label>
                          <input type="email" id="contact-email" name="email" className="bg-[#2d2d2d] border border-gray-600 rounded p-2 text-orange-300 focus:border-cyan-400 outline-none font-mono" placeholder="<input-string>" />
                        </div>

                        <div className="flex flex-col">
                          <label htmlFor="contact-message" className="text-cyan-300 mb-1">"message": <span aria-hidden="true" className="text-white">value</span></label>
                          <textarea id="contact-message" name="message" rows="4" className="bg-[#2d2d2d] border border-gray-600 rounded p-2 text-orange-300 focus:border-cyan-400 outline-none font-mono" placeholder="<textarea-string>"></textarea>
                        </div>

                        <button className="flex items-center justify-center gap-2 py-3 mt-4 bg-green-700/20 border border-green-600 text-green-400 hover:bg-green-700/40 rounded transition-all group">
                          <span className="group-hover:translate-x-1 transition-transform">GIT PUSH --contact</span>
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Bar */}
              <div className="bg-[#007acc] text-white text-xs p-1 flex justify-between px-4 whitespace-nowrap">
                <div className="flex gap-4">
                  <span>main*</span>
                  <span className="flex items-center gap-1">0<span className="text-xs">⚠</span> 0<span className="text-xs">ⓧ</span></span>
                </div>
                <div className="flex gap-4">
                  <span className="hidden sm:inline">Ln 12, Col 45</span>
                  <span>UTF-8</span>
                  <span>JavaScript</span>
                  <span>Prettier</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
