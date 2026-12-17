import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiAlertTriangle,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiLoader,
  FiSend,
} from "react-icons/fi";
import resumePdf from "../assets/ASRUMOCHAN_PARIDA.pdf";
import { profile } from "../constants/portfolioData";
import { easeOut, fadeUp } from "../animations/variants";
import { cn } from "../utils/cn";
import Button from "./ui/Button";
import IstTime from "./ui/IstTime";
import SectionHeading from "./ui/SectionHeading";
import HoloGlobe from "./HoloGlobe";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
  | string
  | undefined;
const autoReplyTemplateId =
  (import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID as string | undefined) ??
  "template_ksbl8c8";
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

type Status = "idle" | "sending" | "success" | "error";

const statusLabels: Record<Status, string> = {
  idle: "Ready",
  sending: "Transmitting",
  success: "Delivered",
  error: "Signal lost",
};

function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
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

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") {
      return;
    }

    const form = event.currentTarget;

    const fromName = (
      form.elements.namedItem("from_name") as HTMLInputElement | null
    )?.value?.trim();
    const fromEmail = (
      form.elements.namedItem("from_email") as HTMLInputElement | null
    )?.value?.trim();
    const message = (
      form.elements.namedItem("message") as HTMLTextAreaElement | null
    )?.value?.trim();

    if (!fromName || !fromEmail || !message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMessage(
        `EmailJS is not configured for this deployment. Missing values: ${
          [
            !serviceId ? "serviceId" : "",
            !templateId ? "templateId" : "",
            !publicKey ? "publicKey" : "",
          ]
            .filter(Boolean)
            .join(", ") || "unknown"
        }.`,
      );
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: fromName,
          from_email: fromEmail,
          name: fromName,
          email: fromEmail,
          user_name: fromName,
          user_email: fromEmail,
          message,
          reply_to: fromEmail,
          subject: `Portfolio contact from ${fromName}`,
          to_email: profile.email,
        },
        {
          publicKey,
        },
      );

      await emailjs.send(
        serviceId,
        autoReplyTemplateId,
        {
          from_name: fromName,
          from_email: fromEmail,
          name: fromName,
          email: fromEmail,
          user_name: fromName,
          user_email: fromEmail,
          message: `Thanks for reaching out, ${fromName}. I have received your message and will get back to you soon.`,
          reply_to: profile.email,
          subject: `Thanks for contacting ${profile.name ?? "me"}`,
          to_email: fromEmail,
        },
        {
          publicKey,
        },
      );

      form.reset();
      setStatus("success");
      setErrorMessage("");
    } catch (error) {
      console.error("EmailJS send failed", error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "The message could not be sent. Please try again later.",
      );
    }
  };

  const sending = status === "sending";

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

      {/* Big email line with copy button and a hand-drawn underline */}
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

        <svg className="contact-squiggle" viewBox="0 0 320 22" aria-hidden="true">
          <motion.path
            d="M3 15 C 45 4, 80 20, 122 11 S 196 3, 238 13 S 300 17, 317 7"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: easeOut }}
          />
        </svg>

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

        <motion.form
          className="hud-panel beam-border contact-form"
          onSubmit={onSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="form-hazard hazard" aria-hidden="true" />
          <div className="panel-bar">
            <span className="panel-bar-title">TX://transmission-console</span>
            <span className="panel-bar-status">
              <span className={cn("led", status === "error" && "is-alt")} />
              {statusLabels[status]}
            </span>
          </div>

          <div className="form-body">
            <div className="form-row">
              <label className="field">
                <span className="field-label">
                  <b>01</b> // Name
                </span>
                <input name="from_name" type="text" placeholder="Your name" autoComplete="name" required />
              </label>
              <label className="field">
                <span className="field-label">
                  <b>02</b> // Email
                </span>
                <input
                  name="from_email"
                  type="email"
                  placeholder="you@domain.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <label className="field">
              <span className="field-label">
                <b>03</b> // Message
              </span>
              <textarea name="message" rows={5} placeholder="Tell me about your project" required />
            </label>

            <div className="form-foot">
              <Button
                type="submit"
                disabled={sending}
                icon={sending ? <FiLoader className="btn-spinner" /> : <FiSend />}
              >
                {sending ? "Transmitting…" : "Transmit message"}
              </Button>
              <p className="form-note">Auto-confirmation sent to your inbox</p>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.p
                  key="success"
                  className="form-status is-ok"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <FiCheckCircle aria-hidden="true" /> Transmission received — message sent successfully.
                </motion.p>
              ) : null}
              {status === "error" ? (
                <motion.p
                  key="error"
                  className="form-status is-error"
                  role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <FiAlertTriangle aria-hidden="true" />
                  {errorMessage ||
                    `Add EmailJS env keys or contact me directly at ${profile.email}.`}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
