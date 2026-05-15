import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import "./Skills.css";

const Skills = () => {
  const { lang } = useContext(LanguageContext);

  return (
    <section className="skills">
      <h2>{lang === "en" ? "# skills" : "# навички"}</h2>
      <div className="skills-grid">
        <div className="skill-box">
          <h3>{lang === "en" ? "Languages" : "Мови"}</h3>
          <p>TypeScript, JavaScript</p>
        </div>


        <div className="skill-box">
          <h3>{lang === "en" ? "Tools" : "Інструменти"}</h3>
          <p>VSCode, Bootstrap, Postman, Figma, Git</p>
        </div>

        <div className="skill-box">
          <h3>{lang === "en" ? "Other" : "Інше"}</h3>
          <p>HTML, CSS, SCSS, REST, Jsx</p>
        </div>

        <div className="skill-box">
          <h3>{lang === "en" ? "Frameworks" : "Фреймворки"}</h3>
          <p>React, Vue, Next</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
