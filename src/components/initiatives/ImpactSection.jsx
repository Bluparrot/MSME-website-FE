import { Users, GraduationCap, Factory, Globe } from "lucide-react";

const stats = [
  { value: "500+", label: "MSME's Empowered", Icon: Users },
  { value: "2000+", label: "Personnel Trained", Icon: GraduationCap },
  { value: "₹2000Cr+", label: "Procurement Value", Icon: Factory },
  { value: "₹300Cr+", label: "Export Orders", Icon: Globe },
];

const highlights = [
  "200+ MSME's achieved defence-specific quality certifications",
  "50+ successful technology transfers from DRDO and defence PSUs",
  "80+ active defence contracts secured by member MSME's",
  "25+ patents filed in defence and aerospace technologies",
];

function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="container">
        <h2>Cumulative Program Impact</h2>

        <div className="init-impact-grid">
          {stats.map(({ value, label, Icon }) => (
            <article className="init-impact-card" key={label}>
              <span className="init-impact-icon" aria-hidden="true">
                <Icon size={36} />
              </span>
              <h3>{value}</h3>
              <p>{label}</p>
            </article>
          ))}
        </div>

        <div className="init-impact-highlight">
          <h3>Success Highlights</h3>
          <ul className="init-highlight-grid">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ImpactSection;
