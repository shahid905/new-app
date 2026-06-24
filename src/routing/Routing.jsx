import { BrowserRouter, Routes, Route } from "react-router"
import About from "../pages/about/About"
import Resume from "../pages/resume/Resume"
import Portfolio from "../pages/portfolio/Portfolio"
import Blog from "../pages/blog/Blog"
import Contact from "../pages/contact/Contact"
import SideBar from "../components/sidebar/SideBar"
import Nav from "../components/nav/Nav"

export default function Routing() {
  return (
    
      <BrowserRouter>
      <main>
      <SideBar/>
      <div className="main-content">
      <Nav/>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
        </div>
        </main>
      </BrowserRouter>
    
  )
}
