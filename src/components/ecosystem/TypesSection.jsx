import { Factory, Cpu, Plane, Wrench } from "lucide-react";

const ecosystemTypes = [
  {
    title: "Manufacturing Units",
    description:
    "Precision component manufacturers, assembly units, and fabrication facilities contributin to defence roduction",  
    tags: ["CNC Machining", "Metal fabrication", "Composite materials", "Electronics assembly"],
    Icon: Factory,
  },
  {
    title: "Technology Providers",
    description:
      "Specialized technology firms offering advanced solutions for defence and aerospace applications.",
tags: ["IoT solutions", "Automation systems", "Testing equipment", "Software services"],
    Icon: Cpu,
  },
  {
    title: "Aerospace Components",
    description:
      "Enterprises manufacturing critical components for aircraft, helicopters, and aerospace systems.",
    tags: ["Avionics parts", "Landing gear", "Hydraulic systems", "Strucutural components"],
    Icon: Plane,
  },
  {
    title: "Maintenance & Services",
    description:
      "Service providers specializing in maintenance, repair, and overhaul of defence equipment.",
    tags: ["Equipment servicing", "Calibration labs", "Refurbishment", "Field support"],
    Icon: Wrench,
  },
];

function TypesSection() {
  return (
    <div className="types-msme-div"
      style={{
         background: "white"
      }}
    >
      <section className="container eco-types">
        <h2>Types of MSME's in Defence & Aerospace</h2>
        <p className="eco-subtitle">
          Our federation represents diverse MSME categories, each contributing
          unique capabilities to the national manufacturing ecosystem.
        </p>

        <div className="types-grid">
          {ecosystemTypes.map(({ title, description, tags, Icon }) => (
            <article className="eco-type-card" key={title}>
              <div className="eco-type-head">
                <span className="eco-type-icon" aria-hidden="true">
                  <Icon size={26} />
                  {/* <br/> */}
                </span>
                <h3>{title}</h3>
              </div>

              <p>{description}</p>

              <ul className="eco-tag-list">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TypesSection;
