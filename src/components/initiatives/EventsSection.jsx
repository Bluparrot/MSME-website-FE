import { Calendar } from "lucide-react";

const events = [
  {
    date: "March 15, 2026",
    title: "Defence Manufacturing Summit 2026",
    details:
      "Annual summit bringing together 500+ stakeholders from MSME sector, Army, and defence PSUs.",
    tag: "Open",
  },
  {
    date: "April 5-7, 2026",
    title: "Aerospace Components Workshop",
    details:
      "Three-day intensive workshop on precision manufacturing for aerospace applications.",
    tag: "Open",
  },
  {
    date: "May 2026",
    title: "Army-MSME Vendor Meet",
    details:
      "Quarterly engagement session with Army procurement teams for new requirements.",
    tag: "Opening Soon",
  },
];

function EventsSection() {
  return (
    <section className="container events-section">
      <div className="init-events-head">
        <span className="init-events-icon" aria-hidden="true">
          <Calendar size={34} />
        </span>
      </div>

      <h2>Upcoming Events & Workshops</h2>
      <p className="init-subtitle">
        Regular events and workshops designed to facilitate networking,
        knowledge sharing, and direct engagement with defence stakeholders.
      </p>

      <div className="init-events-grid">
        {events.map(({ date, title, details, tag }) => (
          <article className="init-event-card" key={title}>
            <p className="init-event-date">{date}</p>
            <h3>{title}</h3>
            <p>{details}</p>
            <span className="init-event-tag">{tag}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default EventsSection;
