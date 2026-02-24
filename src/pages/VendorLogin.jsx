import { ArrowLeft, ArrowRight, CircleAlert, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function VendorLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Login Data:", formData);
    alert("Login attempted.");
  };

  return (
    <section className="vendor-login-section">
      <div className="vendor-login-container">
        <header className="vendor-header">
          <div className="vendor-logo-wrap">
            <img src="/login-logo.png" alt="Vendor portal logo" className="vendor-logo" />
          </div>
          <h1>Vendor Login</h1>
          <p>Defence & Aerospace MSME Federation</p>
        </header>

        <form className="vendor-card" onSubmit={handleSubmit}>
          <div className="vendor-field">
            <label htmlFor="vendor-email">Email Address</label>
            <div className="vendor-input-wrap">
              <span className="vendor-input-icon" aria-hidden="true">
                <Mail size={14} />
              </span>
              <input
                id="vendor-email"
                type="email"
                name="email"
                placeholder="vendor@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="vendor-field">
            <label htmlFor="vendor-password">Password</label>
            <div className="vendor-input-wrap">
              <span className="vendor-input-icon" aria-hidden="true">
                <Lock size={14} />
              </span>
              <input
                id="vendor-password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="vendor-options">
            <label className="vendor-remember">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="vendor-forgot">
              Forgot password?
            </Link>
          </div>

          <button className="vendor-btn" type="submit">
            <span>Sign In</span>
            <ArrowRight size={14} />
          </button>

          <div className="vendor-divider">
            <span>New to the portal?</span>
          </div>

          <Link to="/request-vendor" className="vendor-outline-btn">
            Request Vendor Access
          </Link>
        </form>

        <div className="vendor-secure">
          <div className="vendor-secure-head">
            <CircleAlert size={14} />
            <strong>Secure Access</strong>
          </div>
          <p>
            This portal is for authorized vendors only. Access credentials are
            provided after successful membership verification and approval.
          </p>
        </div>

        <Link to="/" className="back-home">
          <ArrowLeft size={12} />
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default VendorLogin;
