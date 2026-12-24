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

function App() {
  const [projectCategory, setProjectCategory] = useState("all")

  // A filtered-out project card isn't on the page, so the browser needs it back before following the link
  const showAllProjects = () => flushSync(() => setProjectCategory("all"))

  return (
    <div className="overflow-x-clip relative min-h-screen">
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
        <div className="bg-[linear-gradient(to_bottom,transparent_10rem,#0b0f17cc_10rem)] pt-24 text-white">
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
