import { Link } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Logo from "../../assets/icons/Logo.png";
import "./Header.css";

const Header = () => {
  const { lang, toggleLang } = useContext(LanguageContext);

  return (
    <header className="header">
      <img className="logo" src={Logo} alt="Logo" />

      <nav>
        <ul className="menu">
          <li>
            <Link to="/">{lang === "en" ? "# home" : "# головна"}</Link>
          </li>
          <li>
            <Link to="/works">{lang === "en" ? "# works" : "# роботи"}</Link>
          </li>
          <li>
            <Link to="/about-me">{lang === "en" ? "# about-me" : "# про мене"}</Link>
          </li>
          <li>
            <Link to="/contacts">{lang === "en" ? "# contacts" : "# контакти"}</Link>
          </li>
          <li>
            <button onClick={toggleLang} className="lang-btn">
              {lang === "en" ? "UA" : "EN"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
