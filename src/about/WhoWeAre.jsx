import { Building2 } from "lucide-react";

function WhoWeAre() {
  return (
    <section className="container who-we-are">
      <div className="who-text">
        <div className="about-title-row">
          <Building2 size={28} />
          <h2>Who We Are</h2>
        </div>

        <p>
          The Defence and Aerospace MSME Federation is a private, member-driven
          organization established to bridge the gap between India's vibrant
          MSME sector and the strategic requirements of defence and aerospace
          industries.
        </p>
        <p>
          Operating in close alignment with the Indian Army and defence
          procurement agencies, we provide MSMEs with the guidance, resources,
          and connections needed to participate meaningfully in India's defence
          manufacturing ecosystem.
        </p>
        <p>
          Our federation represents over 500 MSMEs across 15 states,
          collectively contributing to critical defence supply chains and
          supporting India's vision of Atmanirbhar Bharat in defence production.
        </p>
      </div>

      <aside className="quick-facts">
        <h3>Quick Facts</h3>
        <div className="fact-row">
          <span>Established</span>
          <strong>2020</strong>
        </div>
        <div className="fact-row">
          <span>Member MSME's</span>
          <strong>500+</strong>
        </div>
        <div className="fact-row">
          <span>States Covered</span>
          <strong>15+</strong>
        </div>
        <div className="fact-row">
          <span>Annual Procurement</span>
          <strong>₹2000+ Cr</strong>
        </div>
        <div className="fact-row">
          <span>Active Programs</span>
          <strong>50+</strong>
        </div>
      </aside>
    </section>
  );
}

export default WhoWeAre;
