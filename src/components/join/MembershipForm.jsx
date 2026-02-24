import { CircleAlert } from "lucide-react";
import { useState } from "react";

const initialFormData = {
  capabilities: "",
  certifications: "",
  city: "",
  companyName: "",
  contactName: "",
  designation: "",
  email: "",
  gstNumber: "",
  message: "",
  msmeType: "",
  phone: "",
  registeredAddress: "",
  state: "",
  udyamNumber: "",
};

function MembershipForm() {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Application Submitted:", formData);
    alert("Application submitted successfully.");
  };

  return (
    <section className="join-page-form-section">
      <div className="container join-page-form-wrap">
        <div className="join-page-form-header">
          <h2>Membership Application</h2>
          <p>
            Submit your application for membership review.Our team will evaluate your profile and 
            <br/> contact you within 7 business days.
          </p>
        </div>

        <form className="join-page-form-card" onSubmit={handleSubmit}>
          <h3>Company Information</h3>

          <div className="join-page-field">
            <label htmlFor="join-company-name">Company Name *</label>
            <input
              id="join-company-name"
              name="companyName"
              placeholder="Enter registered company name"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="join-page-grid-two">
            <div className="join-page-field">
              <label htmlFor="join-udyam-number">Udyam Registration Number *</label>
              <input
                id="join-udyam-number"
                name="udyamNumber"
                placeholder="UDYAM-XX-00-0000000"
                value={formData.udyamNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="join-page-field">
              <label htmlFor="join-gst-number">GST Number *</label>
              <input
                id="join-gst-number"
                name="gstNumber"
                placeholder="Enter GST number"
                value={formData.gstNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="join-page-field">
            <label htmlFor="join-msme-type">Primary Sector</label>
            <select
              id="join-msme-type"
              name="msmeType"
              value={formData.msmeType}
              onChange={handleChange}
              required
            >
              <option value="">Select your MSME category</option>
              <option value="micro">Micro</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
            </select>
          </div>

          <div className="join-page-field">
            <label htmlFor="join-address">Registered Address *</label>
            <input
              id="join-address"
              name="registeredAddress"
              placeholder="Enter complete registered address"
              value={formData.registeredAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div className="join-page-grid-two">
            <div className="join-page-field">
              <label htmlFor="join-city">City *</label>
              <input
                id="join-city"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="join-page-field">
              <label htmlFor="join-state">State *</label>
              <input
                id="join-state"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3>Contact Person Details</h3>

          <div className="join-page-grid-two">
            <div className="join-page-field">
              <label htmlFor="join-contact-name">Full Name *</label>
              <input
                id="join-contact-name"
                name="contactName"
                placeholder="Enter full name"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="join-page-field">
              <label htmlFor="join-designation">Designation *</label>
              <input
                id="join-designation"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="join-page-grid-two">
            <div className="join-page-field">
              <label htmlFor="join-email">Email Address *</label>
              <input
                id="join-email"
                type="email"
                name="email"
                placeholder="email@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="join-page-field">
              <label htmlFor="join-phone">Phone Number *</label>
              <input
                id="join-phone"
                name="phone"
                placeholder="+91 XXXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3>Additional Information</h3>

          <div className="join-page-field">
            <label htmlFor="join-capabilities">Core Capabilities</label>
            <textarea
              id="join-capabilities"
              name="capabilities"
              placeholder="Describe your company's core manufacturing or service capabilities relevant to defence & aerospace"
              rows="2"
              value={formData.capabilities}
              onChange={handleChange}
            />
          </div>

          <div className="join-page-field">
            <label htmlFor="join-certifications">Quality Certifications</label>
            <input
              id="join-certifications"
              name="certifications"
              placeholder="e.g., ISO 9001, AS9100, etc."
              value={formData.certifications}
              onChange={handleChange}
            />
          </div>

          <div className="join-page-field">
            <label htmlFor="join-message">Additional Message</label>
            <textarea
              id="join-message"
              className="join-page-message-box"
              name="message"
              placeholder="Any additional information you'd like to share"
              rows="6"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="join-page-review">
            <div className="join-page-review-head">
              <CircleAlert size={17} />
              <h4>Application Review Process</h4>
            </div>
            <p>
              All applications undergo verification of registration details and
              eligibility criteria. Our team will contact you within 7 business
              days for further process. Submission of false information may
              lead to application rejection.
            </p>
          </div>

          <button className="join-page-submit" type="submit">
            Submit Application
          </button>
          <p className="submit-conditions"> By submitting this application, you agree to our terms and conditions </p>
        </form>
      </div>
    </section>
  );
}

export default MembershipForm;
