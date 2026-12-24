import { FaLinkedinIn, FaGithub, FaArrowDown } from "react-icons/fa";

import ResumeButton from "./ResumeButton";

// Fade from the light opening to the dark page, ending 10rem below this screen.
// Many stops along one curve: with only a few, each change of slope shows as a line.
const FADE_STOPS = Array.from({ length: 33 }, (_, i) => {
  const at = i / 32;
  return { at, eased: at * at * (3 - 2 * at) };
});
const LIGHT_FADE = `linear-gradient(to bottom, ${FADE_STOPS.map(
  ({ at, eased }) => `rgba(0, 0, 0, ${1 - eased}) calc(100% - var(--fade) * ${1 - at})`
).join(", ")})`;
const DARK_FADE = `linear-gradient(to bottom, ${FADE_STOPS.map(
  ({ at, eased }) => `rgba(11, 15, 23, ${0.8 * eased}) ${at * 100}%`
).join(", ")})`;

// The first screen: who this is, what they do, and where to go next.
// All facts come from the resume; keep them in sync when it changes.
const Homepage = () => {
  return (
    <div id="homepage" className="relative w-full min-h-screen [--fade:14rem] [@media(min-width:768px)_and_(min-height:800px)]:[--fade:26rem]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -bottom-40 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at bottom right, rgb(76, 83, 96) 5%, rgba(201, 201, 201, 0.6), rgba(255, 255, 255, 0.6))",
          maskImage: LIGHT_FADE,
          WebkitMaskImage: LIGHT_FADE,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-40 -z-10 h-[var(--fade)]"
        style={{ backgroundImage: DARK_FADE }}
      />
      <div className="max-w-screen-2xl m-auto min-h-screen w-full flex flex-col justify-center items-center px-5 pt-24 pb-16">
        {/* One group: name, what I do, actions */}
        <div className="w-fit max-w-full">
          <h1 className="text-left text-[13vw] sm:text-[10vw] font-bold text-gray-800 leading-[0.9] tracking-tight">
            SWARAJ
            <br /> SHRESTHA
          </h1>

          <p className="mt-6 max-w-[40rem] text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
            Full-stack developer and M.Sc. student in Management &amp; Digital Technology at TUM
          </p>
          <p className="mt-3 max-w-[40rem] text-base sm:text-lg text-gray-800 leading-relaxed">
            Working student at SideStream, building features for a production ERP with TypeScript, Vue and Nuxt.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-gray-900 px-7 py-2.5 font-semibold text-white transition-colors duration-200 hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            >
              View projects
              <FaArrowDown size={12} aria-hidden="true" />
            </a>
            <ResumeButton />
            <div className="flex items-center gap-1 sm:ml-2">
              <a
                href="https://www.linkedin.com/in/swaraj-shrestha/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-gray-900 transition-colors hover:bg-gray-900/10"
              >
                <FaLinkedinIn size={22} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/SwarajStha"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-gray-900 transition-colors hover:bg-gray-900/10"
              >
                <FaGithub size={22} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
