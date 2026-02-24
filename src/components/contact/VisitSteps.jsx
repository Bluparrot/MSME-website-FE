import { visitStepsData } from "../../data/contactData";

function VisitSteps() {
  return (
    <section className="contact-page-visit-section">
      <div className="container">
        <div className="contact-page-visit-card">
          <h2>Plan Your Visit</h2>
          <div className="contact-page-steps-grid">
            {visitStepsData.map((step) => (
              <article key={step.step} className="contact-page-step-card">
                <div className="contact-page-step-number">{step.step}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisitSteps;
