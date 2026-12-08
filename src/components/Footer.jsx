import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="meki-footer">
      <div className="container">

        {/* TOP FOOTER */}
        <div className="footer-top">
          <div className="row g-5">

            {/* BRAND */}
            <div className="col-lg-5">
              <Link to="/" className="footer-logo">
                MEKI<span>.</span>
              </Link>

              <p className="footer-description">
                Bringing people together through collective giving.
                Because when we give together, we create a greater impact.
              </p>

              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/meki.4yu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>

                <a
                  href="https://www.facebook.com/share/1FHBeTzh8b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  FB
                </a>
              </div>
            </div>

            {/* EXPLORE */}
            <div className="col-6 col-lg-2">
              <h6>EXPLORE</h6>

              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About MEKI</Link></li>
                <li><Link to="/campaigns">Campaigns</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* GET INVOLVED */}
            <div className="col-6 col-lg-2">
              <h6>GET INVOLVED</h6>

              <ul>
                <li><Link to="/campaigns">Start a Campaign</Link></li>
                <li><Link to="/campaigns">Support a Cause</Link></li>
                <li><Link to="/about">Join MEKI</Link></li>
                <li><Link to="/contact">Partner With Us</Link></li>
              </ul>
            </div>

            {/* INFORMATION */}
            <div className="col-lg-3">
              <h6>STAY CONNECTED</h6>

              <p className="footer-small-text">
                Be part of a community that believes in making a difference.
              </p>

              <Link to="/contact" className="footer-contact-link">
                Get in touch <span>↗</span>
              </Link>
            </div>

          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <p>© 2026 MEKI. All rights reserved.</p>

          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>

          <span>Built around community. Made for impact.</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;