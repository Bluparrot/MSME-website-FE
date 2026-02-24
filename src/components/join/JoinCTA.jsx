import { Mail, Phone } from "lucide-react";

function JoinCTA() {
  return (
    <section className="join-page-cta-section">
      <div className="container">
        <div className="join-page-cta-card">
          <h3>Questions About Membership?</h3>
          <p>
            Our membership team is here to assist you with your application<br/>
            process and answer your questions.
          </p>
          <div className="join-page-cta-links">
            <a href="mailto:membership@da-fmsme.org">
              <Mail size={13} />
              membership@da-msme.org
            </a>
            <a href="tel:+911123456789">
              <Phone size={13} />
              +91 (123) 456-7890
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinCTA;
