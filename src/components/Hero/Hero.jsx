import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import "./Hero.css";

const Hero = () => {
  const { lang } = useContext(LanguageContext);
  const [openModal, setOpenModal] = useState(false);

  return (
    <section className="hero">
      <div className="hero__text">
        <h1>
  <span className="text-white">
    {lang === "en" ? "Aliya is a " : "Алія є "}
  </span>
  <span className="text-purple">
    {lang === "en" ? "web designer " : "вебдизайнер"}
  </span>
  <span className="text-white">
    {lang === "en" ? "and" : " та "}
  </span>
  <span className="text-purple">
    {lang === "en" ? " front-end developer" : " фронтенд-розробник"}
  </span>
</h1>
        <p>
          {lang === "en"
            ? "She crafts responsive websites where technologies meet creativity"
            : "Вона створює адаптивні сайти, де технології зустрічаються з креативом"}
        </p>
        <button className="hero__btn" onClick={() => setOpenModal(true)}>
          {lang === "en" ? "Contact me !!" : "Звʼяжіться зі мною !!"}
        </button>
      </div>

      <div className="hero__image">
    <img src="/src/assets/images/photo-me.png" alt="My portrait" className="my__image" />
    <div className="decor decor-circle"></div>
    <div className="decor decor-lines"></div>
  </div>

      {openModal && (
        <div className="modal-overlay" onClick={() => setOpenModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenModal(false)}>
              ✕
            </button>
            <div className="modal-content">
              <img src="/src/assets/icons/Logo.png" alt="Modal" />
              <p>
                <div className="contacts">
  {/* Email */}
  <a href="mailto:kaktusikk680@gmail.com" className="contact-link">
    kaktusikk680@gmail.com
  </a>

  {/* Телефон */}
  <a href="tel:+38093288441" className="contact-link">
    +38 (093) 928-84-41
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/aiya-kovtun-88429a378/"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-link"
  >
    LinkedIn
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/aliya.12.01"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-link"
  >
    Instagram
  </a>
</div>
                {lang === "en"
                  ? "Currently working on Portfolio"
                  : "Зараз працюю над портфоліо"}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
