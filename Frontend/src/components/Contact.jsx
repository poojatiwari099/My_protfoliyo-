import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheck,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import portfolio from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import ContactInfoItem from "./ContactInfoItem";

const INITIAL = { name: "", email: "", message: "" };
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const MESSAGE_MAX = 500;
const SUCCESS_RESET_MS = 2500;

function validate(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  if (form.message.length > MESSAGE_MAX) {
    errors.message = `Message must be ${MESSAGE_MAX} characters or less.`;
  }
  return errors;
}

function displayUrl(url = "") {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function Contact() {
  const { personal } = portfolio;
  const reducedMotion = usePrefersReducedMotion();
  const [form, setForm] = useState(INITIAL);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (status !== "success") return undefined;

    const timer = setTimeout(() => {
      setStatus("idle");
      setFeedback("");
    }, SUCCESS_RESET_MS);

    return () => clearTimeout(timer);
  }, [status]);

  const whatsappHref = personal.phone
    ? `https://wa.me/${personal.phone.replace(/\D/g, "")}`
    : "";

  const onChange = (e) => {
    const { name, value } = e.target;
    const nextValue =
      name === "message" ? value.slice(0, MESSAGE_MAX) : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setFeedback("Message sent successfully. I’ll get back to you soon.");
      setForm(INITIAL);
    } catch {
      setStatus("error");
      setFeedback(
        "Couldn’t send the message. Make sure the API is running, then try again."
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build"
          accent="something"
          subtitle="Have a role, freelance gig, or collaboration in mind? Drop a message."
        />

        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <ScrollReveal className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-highlight/35 bg-highlight/15 px-3 py-1.5 text-xs font-semibold tracking-wide text-highlight uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-highlight" />
              Available for opportunities
            </div>

            <p className="text-base leading-relaxed text-muted">
              Prefer email or socials? Reach out directly — I usually respond
              within a day or two.
            </p>

            <div className="space-y-1">
              <ContactInfoItem
                href={`mailto:${personal.email}`}
                icon={FiMail}
                label="Email"
                value={personal.email}
                ariaLabel="Send email"
                title={personal.email}
              />
              <ContactInfoItem
                href={personal.linkedin}
                icon={FiLinkedin}
                label="LinkedIn"
                value={displayUrl(personal.linkedin)}
                external
              />
              <ContactInfoItem
                href={personal.github}
                icon={FiGithub}
                label="GitHub"
                value={displayUrl(personal.github)}
                external
              />
              {personal.phone ? (
                <ContactInfoItem
                  href={whatsappHref}
                  icon={FiPhone}
                  label="WhatsApp"
                  value={personal.phone}
                  external
                />
              ) : null}
              {personal.location ? (
                <ContactInfoItem
                  icon={FiMapPin}
                  label="Location"
                  value={personal.location}
                />
              ) : null}
            </div>

            {personal.resumeUrl ? (
              <a
                href={personal.resumeUrl}
                download="Pooja_Tiwari_Resume.pdf"
                className="btn-outline inline-flex w-full sm:w-auto"
              >
                <FiDownload />
                Download Resume
              </a>
            ) : null}

            <div className="glass-panel rounded-2xl p-4 sm:p-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                Quick facts
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex gap-2">
                  <span className="text-highlight">◆</span>
                  Immediate joiner
                </li>
                <li className="flex gap-2">
                  <span className="text-highlight">◆</span>
                  Full-time and freelance open
                </li>
                <li className="flex gap-2">
                  <span className="text-highlight">◆</span>
                  Noida (on-site / remote)
                </li>
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass-glow space-y-4 rounded-3xl p-5 sm:p-8"
            >
              {[
                {
                  id: "name",
                  label: "Name",
                  type: "text",
                  placeholder: "Your name",
                },
                {
                  id: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "you@example.com",
                },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    value={form[field.id]}
                    onChange={onChange}
                    placeholder={field.placeholder}
                    className="input-field"
                    aria-invalid={Boolean(fieldErrors[field.id])}
                  />
                  {fieldErrors[field.id] ? (
                    <p className="mt-1.5 text-xs text-secondary">
                      {fieldErrors[field.id]}
                    </p>
                  ) : null}
                </div>
              ))}

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-ink"
                  >
                    Message
                  </label>
                  <span className="text-[11px] font-medium text-muted">
                    {form.message.length}/{MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about the project or role..."
                  className="input-field resize-y"
                  aria-invalid={Boolean(fieldErrors.message)}
                />
                {fieldErrors.message ? (
                  <p className="mt-1.5 text-xs text-secondary">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full sm:w-auto"
                whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              >
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#1a1714] border-t-transparent" />
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <motion.span
                      initial={reducedMotion ? false : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 12,
                      }}
                    >
                      <FiCheck />
                    </motion.span>
                    Sent
                  </>
                ) : (
                  <>
                    Send Message
                    <FiSend />
                  </>
                )}
              </motion.button>

              {feedback ? (
                <p
                  className={`rounded-xl px-3 py-2 text-sm ${
                    status === "success"
                      ? "bg-highlight/15 text-highlight"
                      : "bg-secondary/15 text-secondary"
                  }`}
                  role="status"
                >
                  {feedback}
                </p>
              ) : null}

              <p className="text-xs text-muted">
                Ya seedha email karo{" "}
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Send email"
                  title={personal.email}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  {personal.email}
                </a>
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
