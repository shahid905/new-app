import { Link } from "react-router"
export default function Nav() {
  return (
     <nav className="navbar">

        <ul className="navbar-list">

          <li className="navbar-item">
            <Link to="/" className="navbar-link  active" >About</Link>
          </li>

          <li className="navbar-item">
            <Link to="/resume" className="navbar-link" >Resume</Link>
          </li>

          <li className="navbar-item">
            <Link to="/portfolio" className="navbar-link" >Portfolio</Link>
          </li>

          <li className="navbar-item">
            <Link to="/Blog" className="navbar-link" >Blog</Link>
          </li>

          <li className="navbar-item">
            <Link to="/contact" className="navbar-link" >Contact</Link>
          </li>

        </ul>

      </nav>
  )
}
