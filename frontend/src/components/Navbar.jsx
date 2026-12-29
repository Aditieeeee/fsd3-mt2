import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" id="nav-brand">
          <span className="brand-mark" aria-hidden="true">LF</span>
          <span>Campus Lost &amp; Found</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            id="nav-dashboard"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/items"
            id="nav-browse"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report"
            id="nav-report"
            className={({ isActive }) => `nav-link nav-cta${isActive ? ' active' : ''}`}
          >
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;