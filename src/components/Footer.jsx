function Footer() {
  return (
    <footer className="meki-footer">

      <div className="container">

        {/* TOP FOOTER */}
        <div className="footer-top">

          <div className="row g-5">

            {/* BRAND */}
            <div className="col-lg-5">

              <a href="/" className="footer-logo">
                MEKI<span>.</span>
              </a>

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
                <li><a href="/">Home</a></li>
                <li><a href="/about">About MEKI</a></li>
                <li><a href="/campaigns">Campaigns</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>

            </div>

            {/* GET INVOLVED */}
            <div className="col-6 col-lg-2">

              <h6>GET INVOLVED</h6>

              <ul>
                <li><a href="#">Start a Campaign</a></li>
                <li><a href="#">Support a Cause</a></li>
                <li><a href="#">Join MEKI</a></li>
                <li><a href="#">Partner With Us</a></li>
              </ul>

            </div>

            {/* INFORMATION */}
            <div className="col-lg-3">

              <h6>STAY CONNECTED</h6>

              <p className="footer-small-text">
                Be part of a community that believes in making a difference.
              </p>

              <a href="/contact" className="footer-contact-link">
                Get in touch <span>↗</span>
              </a>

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