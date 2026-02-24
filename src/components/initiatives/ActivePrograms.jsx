import {
  Handshake,
  GraduationCap,
  Globe,
  Lightbulb,
  Factory,
  FileCheck
} from "lucide-react";

const programs = [
  {
    title: "Industry-Army Collaboration Program",
    year: "2024",
    status: "Active",
    description:
      "Direct engagement platform connecting MSME's with Indian Army procurement requirements and technical specifications.",
    points: [
      "Quarterly vendor interaction meets with Army procurement teams",
      "Technical requirement workshops",
      "Prototype development support",
      "Field trial participation opportunities",
    ],
    note: "Impact: 150+ MSMEs engaged, ?500Cr+ procurement facilitated",
    Icon: Handshake,
  },
  {
    title: "Skill Development & Certification",
    year: "2024",
    status: "Active",
    description:
"Comprehensive training programs to enhance manufacturing capabilities and ensure compliance with defence quality standards.",
    points: [
"ISO 9001 & AS9100 certification guidance",
      "Precision manufacturing training",
      "Quality management systems",
      "Defence-specific compliance workshops",
    ],
    note: "Impact: 2000t personnel trained, 200+ certifications achieved",
    Icon: GraduationCap,
  },
  {
    title: "Procurement Facilitation Initiative",
    year: "2023",
    status: "Active",
    description:
      "Streamlined pathways for qualified MSME's to participate in defence andaerospace supply chains.",
    points: [
      "Vencor registration assistance",
      "GeM portal onboarding support",
      "Bid preparation guidance",
      "Contract management support",
    ],
    note: ": 300+ MSME's reaistered, 80+ active contracts",
    Icon: Factory,
  },
  {
    title: "Technology Transfer & Innovation",
    year: "2023",
    status: "Active",
    description:
      "Access to advanced technologies, R&D facilities, and innovation ecosystems for competitive advantage.",
    points: [
      "Technology licensing support",
      "R&D collaboration with DRDO labs",
      "Innovation challenge participation",
      "Patent filing assistance",
    ],
    note: "Impact: 50+ technology transfers, 25+ patents filed",
    Icon: Lightbulb,
  },
  {
    title: "Quality Assurance Program",
    year: "2022",
    status: "Active",
    description:
      "Comprehensive quality management support ensuring MSME's meet international defence manufacturing standards.",
    points: [
      "Quality audit preparation",
      "Testing facility access",
      "Metrology calibration support",
      "Non-conformance resolution",
    ],
    note: "Impact: 95% compliance rate among member MSMEs",
    Icon: FileCheck,
  },
  {
    title: "Export Promotion Initiative",
    year: "2022",
    status: "Active",
    description:
      "Supporting MSMEs in accessing international defence markets and building export capabilities.",
    points: [
      "International expo participation",
      "Export documentation support",
      "Foreign buyer connects",
      "Export compliance guidance",
    ],
    note: "Impact: ₹300Cr+ export orders secured",
    Icon: Globe,
  },
];

function ActivePrograms() {
  return (
    <section className="container active-programs">
      <h2>Active Programs</h2>
      <p className="init-subtitle">
       Our federation operates multiple concurrent programs addressing different facets of
MSME empowerment in the defence ecosystem.
      </p>

      <div className="init-program-grid">
        {programs.map(({ title, year, status, description, points, note, Icon }) => (
          <article className="init-program-card" key={title}>
            <div className="init-program-top">
              <span className="init-program-icon" aria-hidden="true">
                <Icon size={36} />
              </span>
              <span className="init-program-badge">{status}</span>
            </div>

            <h3>{title}</h3>
            <p style={{
              fontWeight:500
            }}>{description}</p>

            <p className="init-label" style={{
              fontWeight: 700,
              color:"black"
            }}>Key Features</p>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="init-divider" />

           <p className="init-note">
              <strong>Impact:</strong> {note.replace("Impact:", "")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ActivePrograms;
