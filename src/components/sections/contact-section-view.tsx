"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { interfaceText } from "@/messages/interface";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { links, type Contact } from "../../lib/contact-data";
import "./contact-section.css";

export function ContactSectionView({ contact }: { contact: Contact }) {
  const { locale } = usePortfolioLanguage();
  const text = interfaceText[locale];
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setStatus] = useState<
    "idle" | "copied" | "manual" | "invalid"
  >("idle");
  const manual = useRef<HTMLTextAreaElement>(null);
  const revision = useRef(0);
  const [copiedDraft, setCopiedDraft] = useState("");
  const draft =
    text.greeting +
    name.trim() +
    ".\n" +
    text.subject +
    ": " +
    text.topics[topic] +
    "\n\n" +
    message.trim();
  const status = notice === "copied" && copiedDraft !== draft ? "idle" : notice;
  const [main, ...extra] = links(contact.channels);
  const instagram = main.href;
  const handle = instagram.replace(/\/$/, "").split("/").pop();

  function resetNotice() {
    revision.current++;
    setStatus("idle");
  }

  async function copy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatus("invalid");
      event.currentTarget
        .querySelector<HTMLElement>(
          !name.trim() ? "#sender-name" : "#sender-message",
        )
        ?.focus();
      return;
    }
    const current = ++revision.current;
    try {
      await navigator.clipboard.writeText(draft);
      if (current === revision.current) {
        setCopiedDraft(draft);
        setStatus("copied");
      }
    } catch {
      if (current !== revision.current) return;
      setStatus("manual");
      requestAnimationFrame(() => {
        manual.current?.focus();
        manual.current?.select();
      });
    }
  }

  return (
    <section
      id="contact"
      lang={locale}
      className="rhr-contact section-padding border-t border-border"
      aria-labelledby="contact-title"
    >
      <div className="container-main">
        <div className="text-label text-secondary">
          <span className="text-accent">07</span> &nbsp; {text.contact}
        </div>
        <div className="contact-grid">
          <div>
            <h2 id="contact-title">
              {text.first}
              <br />
              {text.second}
              <span className="text-accent">.</span>
            </h2>
            <p>{contact[locale]}</p>
            <Magnetic strength={0.12}>
              <a
                className="contact-handle"
                target="_blank"
                rel="noopener noreferrer"
                href={instagram}
              >
                @{handle}
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </Magnetic>
            {extra.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px 24px",
                  marginTop: 28,
                }}
              >
                {extra.map((item) => (
                  <a
                    key={item.label}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      borderBottom: "1px solid currentColor",
                      paddingBottom: 3,
                    }}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
          <form noValidate onSubmit={copy} aria-label={text.form}>
            <fieldset>
              <legend>{text.topic}</legend>
              <div className="contact-topics">
                {text.topics.map((item, index) => (
                  <button
                    type="button"
                    key={index}
                    aria-pressed={topic === index}
                    onClick={() => {
                      resetNotice();
                      setTopic(index);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="sender-name">{text.name}</label>
            <input
              id="sender-name"
              aria-invalid={status === "invalid" && !name.trim()}
              aria-describedby={
                status === "invalid" ? "contact-status" : undefined
              }
              autoComplete="name"
              maxLength={60}
              required
              placeholder={text.nickname}
              value={name}
              onChange={(e) => {
                resetNotice();
                setName(e.target.value);
              }}
            />
            <label htmlFor="sender-message">
              {text.message} <small>{message.length} / 700</small>
            </label>
            <textarea
              id="sender-message"
              aria-invalid={status === "invalid" && !message.trim()}
              aria-describedby={
                status === "invalid" ? "contact-status" : undefined
              }
              rows={4}
              maxLength={700}
              required
              data-lenis-prevent=""
              placeholder={text.question}
              value={message}
              onChange={(e) => {
                resetNotice();
                setMessage(e.target.value);
              }}
            />
            <div className="contact-actions">
              <button type="submit">
                {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
                {status === "copied" ? text.done : text.copy}
              </button>
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                {text.open} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p role="status" id="contact-status" className="contact-status">
              {text[status]}
            </p>
            {status === "manual" && (
              <textarea
                aria-label={text.draft}
                ref={manual}
                readOnly
                value={draft}
                onFocus={(e) => e.currentTarget.select()}
                rows={5}
                data-lenis-prevent=""
              />
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
