import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function News() {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", background: "#ffffff", padding: "3rem 0" }}>
      <section className="news container">
        <div className="news-header">
          <div>
            <h2>Latest News & Updates</h2>
            <p>Stay informed about our initiatives and achievements.</p>
          </div>

          <button
            onClick={() => navigate("/news")}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              fontWeight: 600,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              color: "#193252"
            }}
          >
            View All News
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="news-grid">
          <article className="card news-card">
            <span className="news-meta">Feb 5, 2026</span>
            <h3>New Defence Manufacturing Initiative Launched</h3>
            <p>
              Federation announces partnership with 25 MSMEs for advanced
              aerospace components.
            </p>
          </article>

          <article className="card news-card">
            <span className="news-meta">Jan 28, 2026</span>
            <h3>Skill Development Workshop Series</h3>
            <p>
              Registration is open for the precision manufacturing certification
              program.
            </p>
          </article>

          <article className="card news-card">
            <span className="news-meta">Jan 15, 2026</span>
            <h3>Army-MSME Collaboration Summit 2026</h3>
            <p>
              Annual summit brings together 200+ stakeholders for strategic
              partnerships.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default News;
