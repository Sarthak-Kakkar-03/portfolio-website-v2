import { useState } from "react";
import { SITE } from "../../lib/site";
import {
  CheckIcon,
  CopyIcon,
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
} from "../ui/icons";

const WEB3FORMS_KEY = "f0a9c74c-17ce-42b7-b31f-4b79d1772174";

const field =
  "w-full rounded-xl border border-rule bg-paper px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is still visible to select */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="btn-quiet !px-4 !py-2 text-sm"
      aria-live="polite"
    >
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      {copied ? "Copied" : "Copy address"}
    </button>
  );
}

function MessageForm() {
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const sending = status.state === "sending";

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    setStatus({ state: "sending", msg: "" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "New message from portfolio site",
          replyto: data.get("email") || "",
          name: data.get("name") || "",
          email: data.get("email") || "",
          message: data.get("message") || "",
        }),
      });
      const json = await response.json();
      if (response.ok && json.success) {
        setStatus({
          state: "sent",
          msg: "Message sent. Thanks for reaching out.",
        });
        form.reset();
      } else {
        setStatus({
          state: "error",
          msg:
            json.message ||
            "The message couldn't be sent. Try again, or email me directly.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        msg: "The message couldn't be sent. Check your connection and try again, or email me directly.",
      });
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-rule bg-raised p-6 sm:p-8"
    >
      <h3 className="text-lg font-semibold">Send a message</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className={`${field} mt-1.5`}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`${field} mt-1.5`}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            className={`${field} mt-1.5 resize-y`}
          />
        </label>
      </div>

      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="btn-primary disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          className={`text-sm ${
            status.state === "error"
              ? "text-red-700 dark:text-red-400"
              : "text-muted"
          }`}
        >
          {status.msg}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const iconLink =
    "inline-flex items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-ink";

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <p className="text-lg leading-relaxed text-muted">
          Email is the quickest way to reach me.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="mt-4 block break-all text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-heading text-accent transition-colors hover:text-ink"
        >
          {SITE.email}
        </a>
        <div className="mt-5">
          <CopyEmail />
        </div>

        <ul className="mt-12 space-y-3 border-t border-rule pt-6">
          <li>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLink}
            >
              <LinkedInIcon size={18} /> LinkedIn
            </a>
          </li>
          <li>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLink}
            >
              <GitHubIcon size={18} /> GitHub
            </a>
          </li>
          <li>
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLink}
            >
              <FileIcon size={18} /> Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-7">
        <MessageForm />
      </div>
    </div>
  );
}
