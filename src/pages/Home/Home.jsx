import Hero from "../../components/Hero/Hero";
import ProjectsSection from "../../components/ProjectsSection/ProjectsSection";
import Skills from "../../components/Skills/Skills";
import Contacts from "../../components/Contacts/Contacts";

const Home = () => {
  return (
    <div>
      <Hero />
      <ProjectsSection />
      <Skills />
      <Contacts />
      {/* інші секції */}
    </div>
  );
};

export default Home;
