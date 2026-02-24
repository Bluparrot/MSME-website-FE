function CriticalRole() {
  return (
    <div
      style={{
        // width: "100%",
        background: "#f7f9fc",
        padding: "3rem 0"
      }}
    >
      <section
        className="eco-role"
        style={{
          width: "90%",
          margin: "0 auto"
        }}
      >
        <div className="role-text">
          <h2>The Critical Role of MSME's</h2>
          <p>
           MSME's constitute the backbone of India's manufacturing sector, accounting for <br/>
nearly 45% of manufacturing output and 40% of exports. In the defence and<br/>
aerospace sectors, their role is increasingly strategic.

          </p>

          <p>
            Small and medium enterprises bring specialized expertise, manufacturing agility, and <br/>
innovation capabilities that complement large defence PSUs and OEMs. They are
essential for:
          </p>

          <ul className="role-points">
            <li>Reducing import dependence through indigenous manufacturing</li>
            <li>Providing cost-effective solutions for component production</li>
            <li>Enabling rapid prototyping and customization</li>
            <li>Supporting distributed manufacturing networks</li>
            <li>Driving innovation in niche technologies</li>
          </ul>
        </div>

        <div className="role-image">
          <img
            src="/critical-roles.png"
            alt="Advanced manufacturing"
            style={{
              width: "100%",
              borderRadius: "12px"
            }}
          />
        </div>
      </section>
    </div>
  );
}


export default CriticalRole;
