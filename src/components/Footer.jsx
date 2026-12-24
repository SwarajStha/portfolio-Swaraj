import { FaLinkedinIn, FaGithub, FaArrowUp } from "react-icons/fa";
import { FADE_STOPS } from "./fadeStops";

// Site footer: who, where else to find me, and a way back up.
const links = [
  { href: "https://www.linkedin.com/in/swaraj-shrestha/", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://github.com/SwarajStha", label: "GitHub", Icon: FaGithub },
];

const LIGHT_FADE = `linear-gradient(to bottom, ${FADE_STOPS.map(
  ({ at, eased }) => `rgba(0, 0, 0, ${eased}) ${at * 100}%`
).join(", ")})`;

const Footer = () => (
  <footer className="relative w-full bg-[#050507] text-gray-300">
    {/* Sits above the footer, behind the contact form, where the dark page clears */}
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-full -z-10 h-[var(--closing-fade)]"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(201, 201, 201, 0.6), rgba(255, 255, 255, 0.6))",
        maskImage: LIGHT_FADE,
        WebkitMaskImage: LIGHT_FADE,
      }}
    />
    <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-white">Swaraj Shrestha</p>
        <p className="mt-1 text-sm">&copy; {new Date().getFullYear()} · Built with React, Vite and Tailwind</p>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap items-center gap-2">
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-3 text-sm hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Icon aria-hidden="true" />
            {label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
        <a
          href="/Resume.pdf"
          download
          className="inline-flex min-h-[44px] items-center rounded-sm px-3 text-sm hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          CV (PDF)
        </a>
        <a
          href="#homepage"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-3 text-sm hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          <FaArrowUp aria-hidden="true" />
          Back to top
        </a>
      </nav>
    </div>
  </footer>
);

export default Footer;
