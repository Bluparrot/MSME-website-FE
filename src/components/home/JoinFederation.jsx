import { ArrowRight, Users } from "lucide-react";

function JoinFederation() {
  return (
    <section className="home-join">
      <div className="container home-join-content">

        <Users className="join-icon" />

        <h2>Join the Federation Today</h2>

        <p>
          Be part of India's defence manufacturing transformation. Connect with <br></br>
          opportunities, access resources, and contribute to national security.
        </p>

        <button className="btn-primary-membership">
          Apply for Membership
          <ArrowRight className="arrow-right" />
        </button>

      </div>
    </section>
  );
}

export default JoinFederation;
