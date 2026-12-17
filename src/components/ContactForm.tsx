import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { FiAlertTriangle, FiCheck, FiSend } from "react-icons/fi";
import { colors } from "../constants/colors";
import { profile } from "../constants/portfolioData";
import { cn } from "../utils/cn";
import Button from "./ui/Button";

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

/* Paper plane on the submit button: taxis while sending, takes off on success */
const planeVariants: Variants = {
  idle: {
    x: [-18, 0],
    y: [10, 0],
    rotate: 0,
    scale: 1,
    opacity: [0, 1],
    color: colors.bg,
    transition: { duration: 0.4 },
  },
  taxi: {
    y: [0, -3, 0],
    rotate: [0, -10, 0],
    transition: { duration: 0.7, repeat: Infinity, ease: "easeInOut" },
  },
  fly: {
    x: [0, -8, 165],
    y: [0, 4, -95],
    rotate: [0, 12, -28],
    scale: [1, 1.15, 0.6],
    opacity: [1, 1, 0],
    color: [colors.bg, colors.success, colors.success],
    transition: { duration: 0.95, times: [0, 0.2, 1], ease: "easeIn" },
  },
};

/* Confetti burst around the success tick (fixed positions — no randomness in render) */
const CONFETTI = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2 + (index % 2 ? 0.18 : -0.12);
  const distance = 60 + (index % 3) * 16;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    rotate: (index % 2 ? 1 : -1) * (120 + index * 12),
    tone: ["is-success", "is-accent", "is-accent-2"][index % 3],
    shape: index % 4 === 0 ? "is-bar" : null,
  };
});

const SUCCESS_VISIBLE_MS = 7000;

type ContactFormProps = {
  className?: string;
};

/** The "transmission console" contact form (EmailJS). Used in Contact and the Hire Me dialog. */
function ContactForm({ className }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  /** Close the success pop-up; if focus was inside the form, put it back in the first field. */
  const dismissSuccess = useCallback(() => {
    const form = formRef.current;
    const hadFocus = form ? form.contains(document.activeElement) : false;
    setStatus("idle");
    if (hadFocus) {
      requestAnimationFrame(() => form?.querySelector<HTMLInputElement>("input")?.focus());
    }
  }, []);

  // The success pop-up closes itself after a few seconds
  useEffect(() => {
    if (status !== "success") {
      return;
    }
    const timer = window.setTimeout(dismissSuccess, SUCCESS_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [status, dismissSuccess]);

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
  const sent = status === "success";
  const planeState = sending ? "taxi" : sent ? "fly" : "idle";

  const planeIcon = (
    <span className="plane-slot">
      {sent ? (
        <svg className="plane-trail" viewBox="0 0 170 100" aria-hidden="true">
          <motion.path
            d="M4 96C60 90 110 60 166 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.15, ease: "easeOut" }}
          />
        </svg>
      ) : null}
      <motion.span className="plane" variants={planeVariants} initial={false} animate={planeState}>
        <FiSend />
      </motion.span>
      {sent ? (
        <motion.span
          className="plane-check"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 420, damping: 16 }}
        >
          <FiCheck />
        </motion.span>
      ) : null}
    </span>
  );

  return (
    <form ref={formRef} className={cn("hud-panel beam-border contact-form", className)} onSubmit={onSubmit}>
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
          <Button type="submit" disabled={sending} icon={planeIcon} className={sent ? "is-sent" : undefined}>
            {sending ? "Transmitting…" : sent ? "Sent!" : "Transmit message"}
          </Button>
          <p className="form-note">Auto-confirmation sent to your inbox</p>
        </div>

        <AnimatePresence mode="wait">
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

      {/* Playful success pop-up over the form, after the plane has taken off */}
      <AnimatePresence>
        {sent ? (
          <motion.div
            className="tx-success"
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, delay: 0.55 }}
          >
            <motion.div
              className="tx-success-card"
              initial={{ opacity: 0, scale: 0.6, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.7 }}
            >
              <div className="tx-success-badge" aria-hidden="true">
                {CONFETTI.map((piece, index) => (
                  <motion.span
                    key={index}
                    className={cn("confetti", piece.tone, piece.shape)}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
                    animate={{
                      x: [0, piece.x],
                      y: [0, piece.y],
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0.7],
                      rotate: [0, piece.rotate],
                    }}
                    transition={{ duration: 1.2, delay: 1.05, ease: "easeOut" }}
                  />
                ))}
                <svg viewBox="0 0 52 52">
                  <motion.circle
                    cx="26"
                    cy="26"
                    r="24"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.85, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M15 27l7 7 15-16"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 1.3, ease: "easeOut" }}
                  />
                </svg>
              </div>
              <p className="tx-success-title">
                Transmission <span>received!</span>
              </p>
              <p className="tx-success-text">
                Thanks for reaching out — I&apos;ll get back to you soon. A confirmation is on its way to your
                inbox.
              </p>
              <button type="button" className="tx-success-again" onClick={dismissSuccess} autoFocus>
                Send another
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}

export default ContactForm;
