import EcosystemHero from "../components/ecosystem/EcosystemHero";
import CriticalRole from "../components/ecosystem/CriticalRole";
import TypesSection from "../components/ecosystem/TypesSection";
import Benefits from "../components/ecosystem/Benefits";
import Contribution from "../components/ecosystem/Contribution";
import WhyJoin from "../components/ecosystem/WhyJoin";

function Ecosystem() {
  return (
    <div className="eco-page">
      <EcosystemHero />
      <CriticalRole />
      <TypesSection />
      <Benefits />
      <Contribution />
      <WhyJoin />
    </div>
  );
}

export default Ecosystem;
