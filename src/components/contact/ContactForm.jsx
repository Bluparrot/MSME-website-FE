import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  department: "",
  subject: "",
  message: "",
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Message sent successfully.");
  };

  return (
    <section className="contact-page-message-section">
      <div className="container contact-page-message-layout">
        <div className="contact-page-form-panel">
          <h2>Send Us a Message</h2>
          <p>
            Fill out the form below and our team will get back to you within 24
            business hours.
          </p>

          <form onSubmit={handleSubmit} className="contact-page-form">
            <div className="contact-page-form-grid">
              <div className="contact-page-field">
                <label htmlFor="contact-first-name">First Name *</label>
                <input
                  id="contact-first-name"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-page-field">
                <label htmlFor="contact-last-name">Last Name *</label>
                <input
                  id="contact-last-name"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-page-field">
              <label htmlFor="contact-email">Email Address *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="your.email@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-page-field">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                name="phone"
                placeholder="+91 XXXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contact-page-field">
              <label htmlFor="contact-company">Organization / Company</label>
              <input
                id="contact-company"
                name="company"
                placeholder="Enter organization name"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className="contact-page-field">
              <label htmlFor="contact-department">Department *</label>
              <select
                id="contact-department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                <option value="membership">Membership</option>
                <option value="programs">Programs</option>
                <option value="partnerships">Partnerships</option>
                <option value="support">Support</option>
              </select>
            </div>

            <div className="contact-page-field">
              <label htmlFor="contact-subject">Subject *</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="Enter subject of your inquiry"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>


            <div className="contact-page-field">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Please provide details about your inquiry"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button className="contact-page-submit" type="submit">
              <Send size={13} />
              Send Message
            </button>
          </form>
        </div>

        <aside className="contact-page-side-panel">
          <div className="contact-page-map-panel">
            <iframe
              title="Sector 12, Dwarka, New Delhi map"
              src="https://maps.google.com/maps?q=Sector%2012%2C%20Dwarka%2C%20Delhi%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          <div className="contact-page-assistance-panel">
            <h3>Need Immediate Assistance?</h3>
            <p>
              For urgent matters or immediate support, please call our main office
              <br/> during business hours.
            </p>
            <a href="tel:+911123456789">
              <Phone size={14} />
              +91 (11) 2345-6789
            </a>
            <br/>
            <a href="mailto:info@fed-msme.org">
              <Mail size={14} />
              info@da-msme.org
            </a>
          </div>

          <div className="contact-page-region-panel">
            <h3>Regional Presence</h3>
            <p>
              Our federation operates through regional coordinators across 15
              states. For state-specific inquiries, please mention your
              location in the message above.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ContactForm;
