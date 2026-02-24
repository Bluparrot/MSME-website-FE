import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="nav header-inner">


        <div className="logo-wrapper">
          <img src="/fed-logo.png" alt="DA-MSME Federation" className="logo-img" />

          <div className="logo-text">
            <span className="logo-title">
              Federation of MSME vendors of Defence and Aerospace
            </span>
            <span className="logo-subtitle">
              Aligned with Indian Army
            </span>
          </div>
        </div>


        <div className="nav-right">
          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Federation</Link>
            <Link to="/ecosystem">MSME Ecosystem</Link>
            <Link to="/initiatives">Initiatives & Programs</Link>
            <Link to="/news">News & Updates</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="header-buttons">
            <Link to="/join" className="btn-outline-gold">
              Join as MSME
            </Link>

            <Link to="/vendor-login" className="btn-outline-light">
              Vendor Login
            </Link>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
