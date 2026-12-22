import Career from "../landing/Career";
import Finale from "../landing/Finale";
import Hero from "../landing/Hero";
import Process from "../landing/Process";
import ProjectStack from "../landing/ProjectStack";
import Services from "../landing/Services";
import Statement from "../landing/Statement";
import WorkMarquee from "../landing/WorkMarquee";

export default function Landing() {
  return (
    <>
      <Hero />
      <WorkMarquee />
      <Statement />
      <ProjectStack />
      <Services />
      <Process />
      <Career />
      <Finale />
    </>
  );
}
