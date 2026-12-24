import { useState } from 'react'
import { flushSync } from 'react-dom'
import Header from './components/Header'
import Homepage from './components/Homepage'
import Technologies from './components/Technologies'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Photography from './components/Photography'
import Footer from './components/Footer'
import { FADE_STOPS } from './components/fadeStops'

// Dark behind the sections, clearing at the bottom so the page ends as light as it starts
const PAGE_SHADE = `linear-gradient(to bottom, transparent 10rem, ${[
  'rgba(11, 15, 23, 0.8) 10rem',
  ...FADE_STOPS.map(({ at, eased }) => `rgba(11, 15, 23, ${0.8 * (1 - eased)}) calc(100% - var(--closing-fade) * ${1 - at})`),
].join(', ')})`

function App() {
  const [projectCategory, setProjectCategory] = useState("all")

  // A filtered-out project card isn't on the page, so the browser needs it back before following the link
  const showAllProjects = () => flushSync(() => setProjectCategory("all"))

  return (
    <div className="overflow-x-clip relative min-h-screen [--fade:14rem] [--closing-fade:24rem] md:[--closing-fade:46rem] [@media(min-width:768px)_and_(min-height:800px)]:[--fade:26rem]">
      {/* Global Background */}
      <img
        className="fixed top-0 left-0 w-full h-screen object-cover object-left -z-10"
        src="/backgroundPPcropped.webp"
        alt=""
      />
      <header>
        <Header />
      </header>
      {/* Order: who I am, what I do now, the work, how I build, background, then contact */}
      <main>
        <Homepage />
        <div className="pt-24 text-white" style={{ backgroundImage: PAGE_SHADE }}>
          <Experience />
          <Projects activeCategory={projectCategory} onCategoryChange={setProjectCategory} />
          <Technologies onOpenReference={showAllProjects} />
          <Education />
          <Photography />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
