import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Technology from './pages/Technology'
import CreativeMedia from './pages/CreativeMedia'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Race270 from './pages/Race270'
import Research from './pages/Research'
import Leadership from './pages/Leadership'
import Awards from './pages/Awards'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollTop() {
  const { pathname } = useLocation()
  // Curly braces matter here: in current Chrome, window.scrollTo() returns a Promise.
  // Without braces that Promise became the effect's "cleanup", React tried to call it
  // on the next page change, crashed, and the new page rendered blank until a refresh.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="technology" element={<Technology />} />
          <Route path="creative" element={<CreativeMedia />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/race-to-270" element={<Race270 />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="research" element={<Research />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="awards" element={<Awards />} />
          <Route path="experience" element={<Experience />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
