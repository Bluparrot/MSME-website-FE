import JoinHero from "../components/join/JoinHero";
import MembershipInfo from "../components/join/MembershipInfo";
import MembershipForm from "../components/join/MembershipForm";
import JoinCTA from "../components/join/JoinCTA";

function JoinMsme() {
  return (
    <div className="join-page">
      <JoinHero />
      <MembershipInfo />
      <MembershipForm />
      <JoinCTA />
    </div>
  );
}

export default JoinMsme;
