import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import resumePdf from "../assets/ASRUMOCHAN_PARIDA.pdf";
import { profile } from "../constants/portfolioData";
import { fadeUp } from "../animations/variants";
import { cn } from "../utils/cn";
import ContactForm from "./ContactForm";
import IstTime from "./ui/IstTime";
import SectionHeading from "./ui/SectionHeading";
import HoloGlobe from "./HoloGlobe";

function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="get-in-touch" className="section">
      <span className="section-glow" style={{ top: "10%", left: "-30%" }} aria-hidden="true" />

      <SectionHeading
        index="05"
        kicker="Open Channel"
        title="Have a product that"
        accent="needs to launch?"
        subtitle="Have a project in mind or want to collaborate? Let's connect."
      />

      {/* Big email line with copy button, then quick links */}
      <motion.div
        className="contact-hero"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button
            type="button"
            className={cn("copy-pill", copied && "is-copied")}
            onClick={copyEmail}
            aria-label={copied ? "Email copied" : "Copy email address"}
          >
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul className="contact-links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <FiArrowUpRight aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={`tel:${profile.mobile}`}>{profile.mobile}</a>
          </li>
          <li>
            <a href={resumePdf} download="Asrumochan_Parida_CV.pdf">
              Résumé (PDF) <FiDownload aria-hidden="true" />
            </a>
          </li>
        </ul>
      </motion.div>

      <div className="contact-grid">
        <motion.aside
          className="hud-panel hud-corners contact-uplink"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="panel-bar">
            <span className="panel-bar-title">COMM://uplink</span>
            <span className="panel-bar-status">
              <span className="led" /> Signal open
            </span>
          </div>

          <div className="contact-globe">
            <HoloGlobe />
            <p className="contact-globe-caption">
              <span>Remote-ready</span> Collaborating across time zones
            </p>
          </div>

          <dl className="contact-facts">
            <div>
              <dt>Base</dt>
              <dd>India · {profile.location}</dd>
            </div>
            <div>
              <dt>Local time</dt>
              <dd>
                <IstTime /> IST
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="is-live">Open to collaboration</dd>
            </div>
          </dl>
        </motion.aside>

        <motion.div
          className="contact-form-wrap"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
