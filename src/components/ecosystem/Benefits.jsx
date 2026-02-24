import {
  Award,
  TrendingUp,
  Cog,
  CircleCheck,
} from "lucide-react";

const benefits = [
  {
    title: "Quality Certification",
    description:
      "Guidance and support for achieving ISO, AS, and defence-specific quality certifications.",
    Icon: Award,
  },
  {
    title: "Business Growth",
    description:
      "Access to defence procurement opportunities worth thousands of crores annually.",
    Icon: TrendingUp,
  },
  {
    title: "Technology Access",
    description:
      "Exposure to advanced technologies, research facilities, and innovation ecosystems.",
    Icon: Cog,
  },
  {
    title: "Compliance Support",
    description:
      "Expert assistance in meeting regulatory requirements and defence standards.",
    Icon: CircleCheck,
  },
];

const capabilities = [
  "Precision Manufacturing",
  "Quality Assurance Systems",
  "Supply Chain Integration",
  "R&D Capabilities",
  "Export Readiness",
  "Advanced Testing Facilities",
];

function Benefits() {
  return (
    <section className="container eco-benefits">
      <h2>Benefits of Federation Membership</h2>

      <div className="benefit-grid">
        {benefits.map(({ title, description, Icon }) => (
          <article className="benefit-card" key={title}>
            <span className="benefit-icon" aria-hidden="true">
              <Icon size={24} />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="key-capabilities">
        <h3>Key Capabilities Developed</h3>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <div className="capability-item" key={item}>
              <CircleCheck size={17} aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
