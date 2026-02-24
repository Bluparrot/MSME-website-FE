import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-inner">

      <div className="footer-top">

        {/* Column 1 - Logo + About */}
        <div className="footer-col footer-brand">

          <div className="footer-logo">
            
            <img src="/fed-logo.png" alt="DA-MSME Federation" />
          </div>

          <p>
            Empowering MSME's in Defence & Aerospace through collaboration,
            innovation, and alignment with Indian Army initiatives.
          </p>

        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/about">About Federation</Link>
          <Link to="/ecosystem">MSME Ecosystem</Link>
          <Link to="/initiatives">Initiatives & Programs</Link>
          <Link to="/news">News & Updates</Link>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>For MSME's</h4>
          <Link to="/join">Join Federation</Link>
          <Link to="/vendor-login">Vendor Login</Link>
          <Link to="/benefits">Member Benefits</Link>
          <Link to="/resources">Resources</Link>
        </div>

        {/* Column 4 */}
        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p>Defence & Aerospace MSME Federation</p>
          <p>New Delhi, India</p>
          <br/>
          <p>info@da-msme.org</p>
          <p>+91 (123) 456-7890</p>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Defence & Aerospace MSME Federation. All rights reserved.
        </p>

        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/admin">Admin</Link>
        </div>

      </div>
    </div>

    </footer>
  );
}

export default Footer;
