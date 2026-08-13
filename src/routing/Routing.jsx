import { BrowserRouter, Routes, Route } from "react-router"
import About from "../pages/about/About"
import Resume from "../pages/resume/Resume"
import Portfolio from "../pages/portfolio/Portfolio"
import Blog from "../pages/blog/Blog"
import Contact from "../pages/contact/Contact"
import SideBar from "../components/sidebar/SideBar"
import Nav from "../components/nav/Nav"
import MyPage from "../pages/mypage/MyPage"
import Products from "../pages/products/Products"
import GitHub from "../pages/github/GitHub"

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
          <Route path="/github" element={<GitHub />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
        </div>
        </main>
      </BrowserRouter>
    
  )
}
