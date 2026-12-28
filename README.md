# Swaraj Shrestha – Developer Portfolio

A single-page portfolio built with React, Vite and Tailwind CSS. Each section borrows the look of a developer tool: a `git log` timeline, `ls` terminals and a VS Code window.

**Live site:** [swarajshrestha.tech](https://swarajshrestha.tech)

![Home section](docs/screenshots/home.jpg)

---

## Sections

### Home
Name, one line on what I do (role, degree, current job), a **View projects** button, a **Download CV** button for [`public/Resume.pdf`](public/Resume.pdf), and LinkedIn and GitHub links. Sections follow in this order: Experience, Projects, Technologies, Education, Photography, About.

### Experience
A timeline drawn as a real `git log --graph`. Each role is a "commit" card with its dates, its branch and a **Current** tag if I still hold it. Jobs sit on `main` (on the right, with a ring around the current role); university roles live on `feature/…` branches (on the left) that fork off `main` and merge back when the last role on them ends, with parallel branches in their own coloured lanes. Clicking a card opens the full role description, drawn along the same branch line.

![Experience section](docs/screenshots/experience.jpg)

### Projects
- **Featured showcase:** switch between featured projects with `~/featured$ ls`. Each one appears on the device it was built for, next to a terminal with its status and log lines:
  - **CourseNotes** on a phone
  - **GTMAgent** on a laptop, with the browser's address bar following each page
  - **The Tipping Point** (Virtually Done) in a "Casting from Meta Quest 3" window that plays a gameplay clip

  Screens advance on their own (pausing on hover); use the dots, the arrows or the edges of the screen to move through them.
- **Project grid:** filter it by All, AI, Web, Mobile, XR, Data or Desktop. A project can belong to more than one filter. Featured projects carry a **★ Featured** badge that jumps to them in the showcase.
- **Project cards** show when the work happened and its real status (Complete, In progress, Ongoing).
- **Project details:** clicking a project opens a VS Code-style window with a README-style write-up, screenshots and links.
- **Direct links:** every project has its own address, such as [`/#projects/coursenotes`](https://swarajshrestha.tech/#projects/coursenotes), which opens its details straight away. Opening a project puts its link in the address bar.

![Projects section](docs/screenshots/projects.jpg)

| Phone | Laptop | Meta Quest 3 |
|---|---|---|
| ![CourseNotes on the phone](docs/screenshots/showcase-phone.jpg) | ![GTMAgent on the laptop](docs/screenshots/showcase-laptop.jpg) | ![The Tipping Point in the Quest 3 cast window](docs/screenshots/showcase-xr.jpg) |

### Technologies
Tools grouped by type, each with its logo. Select one to see what I use it for and which jobs or projects I've used it in.

![Technologies section](docs/screenshots/technologies.jpg)

### Education
One card per school (TUM, Saint Mary's University, Rato Bangala School). **View details** opens a window with the grade, coursework by subject, awards and scholarships.

![Education section](docs/screenshots/education.jpg)

### Photography
Two cards linking to external photography portfolios on Scop.io and Wix.

![Photography section](docs/screenshots/photography.jpg)

### About
A VS Code-style window with a short bio written as code (`Bio.js`), a profile photo and a contact form. A dot on the `contact.json` tab hints that it opens: it lists email, GitHub and LinkedIn. Form submissions are sent through [Getform](https://getform.io).

![About section](docs/screenshots/about.jpg)

A footer closes the page with LinkedIn, GitHub, the CV and a back-to-top link.

---

## Tech Stack

| Purpose | Library |
|---|---|
| UI framework | [React 18](https://react.dev/) |
| Build tool / dev server | [Vite](https://vite.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) |
| Fonts | [IBM Plex](https://www.ibm.com/plex/) Sans and Mono, served from the site itself via [Fontsource](https://fontsource.org/) |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) |
| Detail windows | [react-modal](https://www.npmjs.com/package/react-modal) |

**Images:** site images are WebP, sized for how large they appear on screen, and load lazily below the first screen.

**Hosting:** DigitalOcean App Platform, which deploys automatically from the `main` branch.

---

## Running Locally

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/SwarajStha/portfolio-Swaraj.git
cd portfolio-Swaraj
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |

> **Windows PowerShell 5.1:** run each command on its own line. This version of PowerShell doesn't support chaining commands with `&&`.

---

## Updating Content

All site content lives in data arrays at the top of each component, so most updates don't need any layout changes.

| To change… | Edit |
|---|---|
| Education and coursework | `educationData` in [`src/components/Education.jsx`](src/components/Education.jsx) |
| Work experience | `experienceData` in [`src/components/Experience.jsx`](src/components/Experience.jsx). Give each role a `branch` (`main` or a `feature/…` name); its lane, fork and merge in the graph are worked out automatically by [`src/components/gitgraph/buildGraph.js`](src/components/gitgraph/buildGraph.js) |
| Projects and project filters | `projectData` and `CATEGORY_LABELS` in [`src/components/Projects.jsx`](src/components/Projects.jsx) |
| Project links | `slug` on each project in `projectData`; give new projects one, and don't change existing ones, because CVs link to them |
| Featured showcase | Add a `showcase` block to a project in `projectData` (format documented at the top of the file); device frames are in [`src/components/showcase/`](src/components/showcase) |
| Technologies | `toolGroups` in [`src/components/toolGroups.js`](src/components/toolGroups.js) |
| Photography links | `photographyData` in [`src/components/Photography.jsx`](src/components/Photography.jsx) |
| Bio and contact form | [`src/components/Contact.jsx`](src/components/Contact.jsx) |
| Downloadable resume | Replace [`public/Resume.pdf`](public/Resume.pdf) (keep the file name) |

Images used by projects and cards go in [`public/images/`](public/images), videos in [`public/videos/`](public/videos); technology icons are in [`src/assets/`](src/assets).

---

## Credits

Technology icons for Vue, Nuxt, tRPC, FastAPI, NumPy, Pandas, scikit-learn, PostgreSQL, GitHub Actions and Claude come from [Devicon](https://devicon.dev/) (MIT licence). Icons for Zod, Prisma, Claude Code and MCP come from [Simple Icons](https://simpleicons.org/) (CC0). IBM Plex is licensed under the SIL Open Font License 1.1.

---

## Contact

**Swaraj Shrestha**
- Portfolio: [swarajshrestha.tech](https://swarajshrestha.tech)
- GitHub: [@SwarajStha](https://github.com/SwarajStha)
- LinkedIn: [swaraj-shrestha](https://www.linkedin.com/in/swaraj-shrestha/)
