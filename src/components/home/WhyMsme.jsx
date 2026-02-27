import { ArrowRight } from "lucide-react";

function WhyMsme() {
  return (
    <section className="why-msme-section">
      <div className="container why-msme-grid">
        <div className="why-msme-content">
          <h2 className="why-msme-title">
            Why MSMEs Matter in Defence
          </h2>

          <p className="why-msme-text">
            Micro, Small, and Medium Enterprises form the backbone of India's
            manufacturing sector, representing agility, innovation, and
            specialized expertise critical to modern defence production.
          </p>

          <p className="why-msme-text">
            Our federation bridges the gap between MSME capabilities and defence
            requirements, ensuring that smaller enterprises can contribute
            meaningfully to national security while achieving sustainable growth.
          </p>

          <p className="why-msme-text">
            Through structured programs and direct alignment with Indian Army
            initiatives, we enable MSMEs to meet stringent quality standards,
            access advanced technologies, and participate in strategic
            procurement processes.
          </p>

          <button className="why-msme-button">
            Explore MSME Ecosystem
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="why-msme-image-wrap">
          <img
            src="/why-msme-tools.png"
            alt="Why MSME Tools"
            className="why-msme-image"
          />
        </div>
      </div>
    </section>
  );
}

export default WhyMsme;
