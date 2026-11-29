import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg meki-navbar">
      <div className="container">

        {/* Logo */}
        <Link to="/" className="navbar-brand meki-logo">
          MEKI<span>.</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mekiNav"
          aria-controls="mekiNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="mekiNav">

          <ul className="navbar-nav mx-auto meki-nav-links">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/campaigns" className="nav-link">Campaigns</Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link">About Us</Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
            </li>
          </ul>

          {/* Call to Action */}
          <Link to="/campaigns" className="meki-nav-button">
            Start a Campaign
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;