import "./Footer.css";

import figma from "../../assets/icons/figma.svg";
import instagram from "../../assets/icons/instagram.svg";
import discord from "../../assets/icons/discord.svg";
import github from "../../assets/icons/github.svg";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h3>Aliya</h3>
        <p>
          <a href="mailto:kaktusikk680@gmail.com">kaktusikk680@gmail.com</a>
        </p>
        <p>Front-end developer</p>
      </div>

      <div className="footer-right">
        <h3>Media</h3>
        <div className="icons">
          <a href="https://github.com/alya-prcs" target="_blank" rel="noopener noreferrer">
            <img src={github} alt="GitHub" />
          </a>
          <a href="https://www.figma.com/files/team/1312698217046060311/all-projects?fuid=1312698214522175898" target="_blank" rel="noopener noreferrer">
            <img src={figma} alt="Figma" />
          </a>
          <a href="-" target="_blank" rel="noopener noreferrer">
            <img src={discord} alt="Discord" />
          </a>
          <a href="https://www.instagram.com/aliya.12.01" target="_blank" rel="noopener noreferrer">
            <img src={instagram} alt="instagram" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2026. Made by Aliya</p>
      </div>
    </footer>
  );
};

export default Footer;
