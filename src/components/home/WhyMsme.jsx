import { ArrowRight } from "lucide-react";

function WhyMsme() {
  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "4rem 0"
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center"
        }}
      >
        {/* LEFT SIDE CONTENT */}
        <div>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem" }}>
            Why MSMEs Matter in Defence
          </h2>

          <p style={{ fontSize: "0.9rem", marginBottom: "1rem", lineHeight: 1.7, color:"#5f6367" }}>
            Micro, Small, and Medium Enterprises form the backbone of India's
            manufacturing sector, representing agility, innovation, and
            specialized expertise critical to modern defence production.
          </p>

          <p style={{ fontSize: "0.9rem", marginBottom: "1rem", lineHeight: 1.7, color:"#5f6367" }}>
            Our federation bridges the gap between MSME capabilities and defence
            requirements, ensuring that smaller enterprises can contribute
            meaningfully to national security while achieving sustainable growth.
          </p>

          <p style={{fontSize: "0.9rem", marginBottom: "1rem", lineHeight: 1.7, color:"#5f6367" }}>
            Through structured programs and direct alignment with Indian Army
            initiatives, we enable MSMEs to meet stringent quality standards,
            access advanced technologies, and participate in strategic
            procurement processes.
          </p>

          <button
            style={{
              padding: "0.6rem 1.6rem",
              borderRadius: "0.6rem",
              border: "2px solid #0d1b2a",
              background: "#f7f9fc",
              color: "#0d1b2a",
              fontWeight: 400,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem"
            }}
          >
            Explore MSME Ecosystem
            <ArrowRight size={16} />
          </button>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div>
          <img
            src="/why-msme-tools.png"
            alt="Why MSME Tools"
            style={{
              width: "100%",
              borderRadius: "1rem",
              objectFit: "cover"
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default WhyMsme;
