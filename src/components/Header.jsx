import { INSTAGRAM_URL } from '../constants'

function Header() {
  return (
    <header id="header">
      <input
        type="checkbox"
        id="toggle-menu"
        role="button"
        aria-label="Toggle menu"
      />
      <label htmlFor="toggle-menu" className="toggle-menu">
        Menu
      </label>
      <nav id="nav-bar" className="navbar">
        <ul className="menu">
          <li>
            <a className="nav-link" href="#services">
              Services
            </a>
          </li>
          <li>
            <a className="nav-link" href="#featured">
              Our Story
            </a>
          </li>
          <li>
            <a className="nav-link" href="#contact">
              Contact Us
            </a>
          </li>
        </ul>
        <ul className="social-menu">
          <li>
            <a href="#" aria-label="Etsy">
              <i className="fa fa-etsy" aria-hidden="true"></i>
            </a>
          </li>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa fa-instagram" aria-hidden="true"></i>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
