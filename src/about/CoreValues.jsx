import { Award, Users, Flag } from "lucide-react";

function CoreValues() {
  return (
    <section className="about-core-values">
      <div className="container">
        <h2>Our Core Values</h2>

        <div className="values-grid">
          <article className="value-card">
            <div className="value-icon-box">
              <img
                src="/fed-logo.png"
                alt="Federation"
                className="value-logo-icon"
              />
            </div>
            <h3>Integrity</h3>
            <p>
              Maintaining highest standards of transparency and ethical conduct
              in all engagements.
            </p>
          </article>

          <article className="value-card">
            <div className="value-icon-box">
              <Award size={18} />
            </div>
            <h3>Excellence</h3>
            <p>
              Commitment to quality, precision, and continuous improvement in
              defence manufacturing.
            </p>
          </article>

          <article className="value-card">
            <div className="value-icon-box">
              <Users size={18} />
            </div>
            <h3>Collaboration</h3>
            <p>
              Building strong partnerships between industry, defence forces, and
              government bodies.
            </p>
          </article>

          <article className="value-card">
            <div className="value-icon-box">
              <Flag size={18} />
            </div>
            <h3>National Service</h3>
            <p>
              Contributing to India's strategic autonomy and defence
              preparedness.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
