import { FileText, BadgeCheck } from "lucide-react";
import { eligibilityCriteria, membershipBenefits } from "../../data/joinData";

function MembershipInfo() {
  return (
    <section className="join-page-info-wrap">
      <div className="container join-page-info">
        <article className="join-page-info-card">
          <div className="join-page-info-head">
            <span className="join-page-info-icon join-page-info-icon-benefit">
              <img
                src="/small-logo-fed.png"
                alt="Membership benefits icon"
                style={{ height: "85%" }}
              />
            </span>
            <h3>Membership Benefits</h3>
          </div>
          <ul className="custom-list">
            {membershipBenefits.map((item, index) => (
              <li key={`benefit-${index}`} className="list-item">
                <BadgeCheck size={16} className="list-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="join-page-info-card">
          <div className="join-page-info-head">
            <span className="join-page-info-icon join-page-info-icon-eligible">
              <FileText size={13} />
            </span>
            <h3>Eligibility Criteria</h3>
          </div>
          <ul className="custom-list">
            {eligibilityCriteria.map((item, index) => (
              <li key={`eligibility-${index}`} className="list-item">
                <BadgeCheck size={16} className="list-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default MembershipInfo;
