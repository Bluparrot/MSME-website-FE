import { Handshake, Settings, Factory, TrendingUp, ArrowRight } from "lucide-react";

function Programs() {
  return (
    <section className="programs container">
      <h2>Key Initiatives & Programs</h2>
      <p>
        Comprehensive support systems designed to elevate MSME capabilities and
        foster meaningful defence sector participation.
      </p>

      <div className="program-grid">
        <article className="card program-card">
          <div className="program-icon" aria-hidden="true">
            <Handshake size={20} />
          </div>
          <h3>Industry-Army Collaboration</h3>
          <p>
            Bridging the gap between MSMEs and defence procurement through
            structured engagement programs.
          </p>
        </article>

        <article className="card program-card">
          <div className="program-icon" aria-hidden="true">
            <Settings size={20} />
          </div>
          <h3>Skill Development</h3>
          <p>
            Advanced training programs to enhance manufacturing capabilities and
            quality standards.
          </p>
        </article>

        <article className="card program-card">
          <div className="program-icon" aria-hidden="true">
            <Factory size={20} />
          </div>
          <h3>Procurement Facilitation</h3>
          <p>
            Streamlined pathways for MSMEs to participate in defence and
            aerospace supply chains.
          </p>
        </article>

        <article className="card program-card">
          <div className="program-icon" aria-hidden="true">
            <TrendingUp size={20} />
          </div>
          <h3>Technology Transfer</h3>
          <p>
            Access to cutting-edge technologies and innovation ecosystems for
            competitive advantage.
          </p>
        </article>
      </div>

      <button className="all-programs">
        View All Programs
        <ArrowRight size={16} />
      </button>
    </section>
  );
}

export default Programs;
