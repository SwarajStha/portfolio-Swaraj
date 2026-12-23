import { FaLinkedinIn, FaGithub, FaArrowUp } from "react-icons/fa";

// Site footer: who, where else to find me, and a way back up.
const links = [
  { href: "https://www.linkedin.com/in/swaraj-shrestha/", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://github.com/SwarajStha", label: "GitHub", Icon: FaGithub },
];

const Footer = () => (
  <footer className="w-full bg-gray-900 text-gray-300">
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
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-3 text-sm hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon aria-hidden="true" />
            {label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
        <a
          href="/Resume.pdf"
          download
          className="inline-flex min-h-[44px] items-center rounded-sm px-3 text-sm hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          CV (PDF)
        </a>
        <a
          href="#homepage"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-3 text-sm hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <FaArrowUp aria-hidden="true" />
          Back to top
        </a>
      </nav>
    </div>
  </footer>
);

export default Footer;
