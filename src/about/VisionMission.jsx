import { Eye, Target } from "lucide-react";

function VisionMission() {
  return (
    <div className="vision-mission-div"
       style={{
        backgroundColor: "#ffffff",
        width: "100%",
        marginTop:"2%",
         padding: "5rem 0" 
      }}
    >
    <section className="container vision-mission">
      <article className="about-info-card">
        <div className="about-title-row">
          <Eye size={24} />
          <h3>Vision</h3>
        </div>
        <p>
          To create a self-reliant, globally competitive defence manufacturing
          ecosystem where MSMEs are integral partners in India's journey toward
          strategic autonomy and technological leadership in defence and
          aerospace sectors.
        </p>
      </article>

      <article className="about-info-card">
        <div className="about-title-row about-title-row-green">
          <Target size={24} />
          <h3>Mission</h3>
        </div>
        <p>
          To strengthen India's defence and aerospace manufacturing capabilities
          by empowering MSMEs through strategic partnerships, technology access,
          skill development, and structured engagement with the Indian Army and
          defence establishments.
        </p>
      </article>
    </section>
    </div>
  );
}

export default VisionMission;
