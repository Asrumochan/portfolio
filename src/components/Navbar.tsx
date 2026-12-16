import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../constants/portfolioData";
import { useActiveSection } from "../hooks/useActiveSection";
import { useNow } from "../hooks/useClock";
import { easeOut, fadeUp, stagger } from "../animations/variants";
import { cn } from "../utils/cn";
import BrandMark from "./ui/BrandMark";

const links = navLinks.map((label, index) => ({
  label,
  id: label.toLowerCase().replace(/\s+/g, "-"),
  index: String(index + 1).padStart(2, "0"),
}));

const sectionIds = ["home", ...links.map((link) => link.id)];

const istFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function IstTime() {
  const now = useNow();
  return <>{istFormatter.format(now)}</>;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <motion.header
        className={cn("nav", (scrolled || open) && "is-scrolled")}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: easeOut }}
      >
        <div className="nav-inner">
          <a className="nav-brand" href="#home" aria-label="Back to top" onClick={close}>
            <BrandMark />
            <span className="nav-brand-text">
              <span className="nav-brand-name">ASRUMOCHAN</span>
              <span className="nav-brand-role">Full Stack // Dev</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={cn("nav-link", isActive && "is-active")}
                  aria-current={isActive ? "true" : undefined}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="nav-idx">{link.index}</span>
                  {link.label}
                </a>
              );
            })}
          </nav>

          <span className="nav-hud">
            <span className="led" />
            <b>IST</b>
            <IstTime />
          </span>

          <button
            type="button"
            className={cn("nav-burger", open && "is-open")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.ul
              className="nav-overlay-list"
              variants={stagger(0.07, 0.08)}
              initial="hidden"
              animate="show"
            >
              {links.map((link) => (
                <motion.li key={link.id} variants={fadeUp}>
                  <a
                    href={`#${link.id}`}
                    className={cn("nav-overlay-link", active === link.id && "is-active")}
                    onClick={close}
                  >
                    <span>{link.index}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <div className="nav-overlay-foot">
              <span>
                <span className="led" /> Online
              </span>
              <span>
                IST <IstTime />
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
