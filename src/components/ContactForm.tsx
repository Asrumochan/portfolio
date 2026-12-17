import { useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertTriangle, FiCheckCircle, FiLoader, FiSend } from "react-icons/fi";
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

type ContactFormProps = {
  className?: string;
};

/** The "transmission console" contact form (EmailJS). Used in Contact and the Hire Me dialog. */
function ContactForm({ className }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
    <form className={cn("hud-panel beam-border contact-form", className)} onSubmit={onSubmit}>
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
    </form>
  );
}

export default ContactForm;
