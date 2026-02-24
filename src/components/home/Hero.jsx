import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero">

      {/* Overlay */}
      <div className="hero-overlay" />

      <div className="hero-content">

        <img
          src="/fed-logo.png"
          alt="DA-MSME Federation"
          className="hero-logo"
        />

        <h1>
          Empowering MSME's in <br />
          Defence & Aerospace
        </h1>

        <span style={{color:"white"}}>
          A private federation strengthening India's defence manufacturing ecosystem  <br/>
          through strategic collaboration with the Indian Army and aerospace sector.
        </span>

        <div className="hero-actions">
          <button className="btn-primary">
            Apply for Membership
            <ArrowRight className="arrow-right" />
          </button>

          <button className="btn-hero-outline">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;
