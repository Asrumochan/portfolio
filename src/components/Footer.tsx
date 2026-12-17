import { FaRegCopyright } from "react-icons/fa";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../constants/portfolioData";
import BrandMark from "./ui/BrandMark";

const YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-hazard hazard" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-top">
          <a className="nav-brand" href="#home" aria-label="Back to top">
            <BrandMark />
            <span className="nav-brand-text">
              <span className="nav-brand-name">ASRUMOCHAN</span>
              <span className="nav-brand-role">Full Stack // Dev</span>
            </span>
          </a>

          <p className="footer-tagline">
            End of transmission. Thanks for visiting — let&apos;s build something remarkable together.
          </p>

          <div className="footer-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            <FaRegCopyright aria-hidden="true" /> {YEAR} Asrumochan Parida. All Rights Reserved.
          </p>
          <p className="footer-colophon">
            <span className="led" /> Set in Space Grotesk, Instrument Serif &amp; Orbitron · Hand-built in React
          </p>
          <a className="footer-totop" href="#home">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
