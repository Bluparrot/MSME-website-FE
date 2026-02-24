import { Award, Target } from "lucide-react";

function MissionVision() {
  return (
    <div className="mission-wrapper">
      <section className="mission container">

        <div className="card">
          <div className="card-target">
            <Target className="target-icon"/>
            <h3>Our Mission</h3>
          </div>
          <p>
            To strengthen India's defence and aerospace manufacturing capabilities
            by empowering MSME's through strategic partnerships, technology access,
            and structured engagement with the Indian Army and defence establishments.
          </p>
        </div>

        <div className="card">
          <div className="card-title">
            <Award className="title-icon" />
            <h3>Our Vision</h3>
          </div>
          <p>
            To create a self-reliant defence manufacturing ecosystem where MSME's
            are integral partners in India's journey toward strategic autonomy and
            technological leadership in defence and aerospace sectors.
          </p>
        </div>

      </section>
    </div>
  );
}

export default MissionVision;
