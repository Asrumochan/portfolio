import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import resumePdf from "../assets/ASRUMOCHAN_PARIDA.pdf";
import { profile, projects } from "../constants/portfolioData";
import { easeOut, fadeUp, stagger } from "../animations/variants";
import { useScramble } from "../hooks/useScramble";
import { useTypewriter } from "../hooks/useTypewriter";
import Button from "./ui/Button";
import HoloPortrait from "./HoloPortrait";

function splitName(value: string): [string, string] {
  const space = value.indexOf(" ");
  return space === -1 ? [value, ""] : [value.slice(0, space), value.slice(space + 1)];
}

const titleCase = (value: string) => value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());

const [firstName, lastName] = splitName(profile.name);
const yearsValue = profile.years.replace(/\D/g, "");
const yearsSuffix = profile.years.replace(/\d/g, "");
const EDITION = new Date().getFullYear();

type NameLineProps = {
  text: string;
  live: string;
};

/** Sci-fi line of the hero name: decrypting text + RGB-split glitch layers. */
function NameLine({ text, live }: NameLineProps) {
  return (
    <span className="hero-name-line glitch" data-text={text} aria-hidden="true">
      <span className="scramble">
        <span className="scramble-ghost">{text}</span>
        <span className="scramble-live">{live}</span>
      </span>
    </span>
  );
}

function Hero() {
  const { output: liveFirst, replay } = useScramble(firstName, { delay: 450, duration: 1200 });
  const { typed } = useTypewriter(profile.subtitle, { speed: 22, delay: 1300 });

  const handleNameHover = (event: PointerEvent<HTMLHeadingElement>) => {
    if (event.pointerType === "mouse") {
      replay();
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-floor" aria-hidden="true">
        <div className="hero-floor-grid" />
      </div>

      <motion.div
        className="hero-masthead"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: easeOut }}
      >
        <span>Portfolio · Edition {EDITION}</span>
        <span className="hide-sm">{profile.role}</span>
        <span>Based in India · {profile.location}-ready</span>
      </motion.div>

      <div className="hero-inner">
        <motion.div className="hero-copy" variants={stagger(0.12, 0.3)} initial="hidden" animate="show">
          <motion.p className="hero-status" variants={fadeUp}>
            <span className="led" />
            System online
            <span className="sep">//</span>
            <span className="hide-xs">Open to collaboration</span>
          </motion.p>

          <motion.p className="hero-greet" variants={fadeUp}>
            <span className="prompt">&gt;</span>
            Hello world, I&apos;m
          </motion.p>

          <motion.h1 className="hero-name" variants={fadeUp} onPointerEnter={handleNameHover}>
            <span className="sr-only">{profile.name}</span>
            <NameLine text={firstName} live={liveFirst} />
            {lastName ? (
              <span className="hero-name-serif" aria-hidden="true">
                {titleCase(lastName)}
                <span className="hero-name-beam" />
              </span>
            ) : null}
          </motion.h1>

          <motion.p className="hero-role" variants={fadeUp}>
            <span className="tag">&lt;</span>
            {profile.role}
            <span className="tag"> /&gt;</span>
          </motion.p>

          <motion.p className="hero-sub" variants={fadeUp}>
            <span className="sr-only">{profile.subtitle}</span>
            <span className="typed-stack" aria-hidden="true">
              <span className="typed-ghost">{profile.subtitle}</span>
              <span>
                {typed}
                <span className="typed-caret" />
              </span>
            </span>
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <Button href="#get-in-touch" icon={<FiArrowRight />}>
              Hire Me
            </Button>
            <Button
              href={resumePdf}
              variant="ghost"
              icon={<FiDownload />}
              download="Asrumochan_Parida_CV.pdf"
            >
              Download CV
            </Button>
          </motion.div>

          <motion.ul className="hero-meta" variants={fadeUp}>
            <li>
              <b>
                {yearsValue}
                <span>{yearsSuffix}</span>
              </b>
              <small>Years experience</small>
            </li>
            <li>
              <b>{String(projects.length).padStart(2, "0")}</b>
              <small>Projects built</small>
            </li>
            <li>
              <b>
                MERN<span>+</span>
              </b>
              <small>Next.js · PostgreSQL · AWS</small>
            </li>
          </motion.ul>
        </motion.div>

        <HoloPortrait />
      </div>

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        Scroll
        <span className="hero-scroll-track" aria-hidden="true" />
      </motion.a>
    </section>
  );
}

export default Hero;
