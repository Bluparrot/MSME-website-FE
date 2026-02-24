import InitiativesHero from "../components/initiatives/InitiativesHero";
import ActivePrograms from "../components/initiatives/ActivePrograms";
import EventsSection from "../components/initiatives/EventsSection";
import ImpactSection from "../components/initiatives/ImpactSection";
import Participate from "../components/initiatives/Participate";

function Initiatives() {
  return (
    <div className="init-page">
      <InitiativesHero />
      <ActivePrograms />
      <EventsSection />
      <ImpactSection />
      <Participate />
    </div>
  );
}

export default Initiatives;
