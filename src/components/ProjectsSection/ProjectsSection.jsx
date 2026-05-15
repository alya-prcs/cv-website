import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import "./ProjectsSection.css";

const ProjectCard = ({ title, description, tech, liveLink, cachedLink }) => {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <p className="tech">{tech}</p>
      <div className="buttons">
        {liveLink && (
          <a href={liveLink} target="_blank" rel="noopener noreferrer" className="btn">
            Open
            
          </a>
        )}
        
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const { lang } = useContext(LanguageContext);

  // 🔑 Масив проєктів — просто додаєш свої
  const projects = [
    {
      title: "Rick and Morty",
      description: lang === "en" ? "The first project to use the API" : "Перший проект, у якому використовується API",
      tech: "Api, CSS, JavaScript",
      liveLink: "https://nikamartynchuk.github.io/rick-and-morty/",
    },
    {
      title: "Modimal",
      description: lang === "en" ? "Online shop " : "Інтернет-магазин ",
      tech: "HTML, CSS, JS ",
      liveLink: "https://kovalchuk22.github.io/modimal/index.html",
    },
    {
      title: "Weather-forecast",
      description: lang === "en" ? "Weather forecast website" : "Сайт прогнозу погоди",
      tech: "React, Node.js, MongoDB",
      liveLink: "https://alya-prcs.github.io/Weather-forecast/",
    },
  ];

  return (
    <section className="projects">
      <h2>{lang === "en" ? "# projects" : "# роботи"}</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;