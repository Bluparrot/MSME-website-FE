import AboutHero from "../about/AboutHero";
import WhoWeAre from "../about/WhoWeAre";
import VisionMission from "../about/VisionMission";
import Objectives from "../about/Objectives";
import CoreValues from "../about/CoreValues";
import Alignment from "../about/Alignment";

function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <WhoWeAre />
      <VisionMission />
      <Objectives />
      <CoreValues />
      <Alignment />
    </div>
  );
}

export default About;
