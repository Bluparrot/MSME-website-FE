function Contribution() {
  return (
    <section
      className="eco-contribution-wrap"
      style={{
        width: "100%",
        background: "linear-gradient(to bottom, #0d1b2a, #2e4f3f)", // blue → green
        padding: "4rem 0",
      }}
    >
      <div className="container">
        <div className="eco-contribution">
          <h2>MSME Contribution to Defence Manufacturing</h2>

          <div className="contribution-grid">
            <div className="contribution-item">
              <h3>500+</h3>
              <p>Active Member MSMEs</p>
            </div>

            <div className="contribution-item">
              <h3>₹2000 Cr+</h3>
              <p>Annual Production Value</p>
            </div>

            <div className="contribution-item">
              <h3>15+</h3>
              <p>States Represented</p>
            </div>

            <div className="contribution-item">
              <h3>10,000+</h3>
              <p>Jobs Created</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export default Contribution;
