import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import "./Contacts.css";
import ContactDecor from "../../assets/images/photo-contact.png"; 

const Contacts = () => {
  const { lang } = useContext(LanguageContext);

  return (
    <section className="contacts">
      <div className="contacts-left">
        <h2>{lang === "en" ? "# contacts" : "# контакти"}</h2>
        <p>
          {lang === "en"
            ? "I'm interested in freelance opportunities. However, if you have other request or question, don't hesitate to contact me."
            : "Я зацікавлена у фріланс-проєктах. Але якщо у вас є інші запити чи питання — не соромтеся звертатися."}
        </p>
      </div>

      <div className="contacts-content">
        <div className="contacts-right">
        <h3>{lang === "en" ? "Message me here" : "Напишіть мені тут"}</h3>
        <ul>
          <li><span className="icon">💬</span> Discord: !Elias#3519</li>
          <li><span className="icon">📧</span> Email: <a href="mailto:kaktusikk680@gmail.com">kaktusikk680@gmail.com</a></li>
          <li><span className="icon">📱</span> Phone: <a href="tel:+38093288441">+38 (093) 928-84-41</a></li>
          <li><span className="icon">🔗</span> LinkedIn: <a href="https://www.linkedin.com/in/aiya-kovtun-88429a378/" target="_blank" rel="noopener noreferrer">linkedin.com/in/aiya-kovtun-88429a378/</a></li>
          <li><span className="icon">📷</span> Instagram: <a href="https://www.instagram.com/aliya.12.01" target="_blank" rel="noopener noreferrer">@aliya.12.01</a></li>
        </ul>
      </div>

      <div className="contacts-decor">
        <img src={ContactDecor} alt="Decorative element" />
        
      </div>
      </div>
    </section>
  );
};

export default Contacts;