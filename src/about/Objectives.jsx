const objectives = [
  "Facilitate strategic partnerships between MSMEs and defence establishments.",
  "Enhance manufacturing capabilities through technology transfer and training.",
  "Streamline procurement processes for qualified MSME vendors.",
  "Foster innovation and R&D in defence and aerospace technologies.",
  "Ensure quality compliance and international standards adherence.",
  "Promote Make in India initiatives in the defence sector.",
];

function Objectives() {
  return (
    <section className="about-objectives">
      <div className="container">
        <h2>Our Objectives</h2>
        <div className="objective-grid">
          {objectives.map((item, index) => (
            <article className="objective-item" key={item}>
              <span className="objective-number">{index + 1}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Objectives;
