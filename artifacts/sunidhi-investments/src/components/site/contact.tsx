import { type FormEvent, useEffect, useState } from "react";
import { Check, ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactInquiryRequestSchema } from "@workspace/api-zod/contact";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, enquiryMessage } from "@/lib/whatsapp";

export function Contact() {
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const { contact, business } = siteConfig;
  useEffect(() => {
    const handle = (event: Event) => {
      const detail = (
        event as CustomEvent<{ service: string; message?: string }>
      ).detail;
      setService(detail.service);
      if (detail.message) setMessage(detail.message);
      setDraft("");
      setError("");
    };
    window.addEventListener("sunidhi:consultation", handle);
    return () => window.removeEventListener("sunidhi:consultation", handle);
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const result = ContactInquiryRequestSchema.safeParse({
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      service,
      message,
      consent: data.get("consent") === "on",
      website: data.get("website"),
    });
    if (!result.success) {
      const issue = result.error.issues[0];
      const labels: Record<string, string> = {
        name: "your full name (2–120 characters)",
        phone: "a valid phone number",
        email: "a valid email address",
        service: "a service of interest",
        message: "a message with 5–2,000 characters",
        consent: "your consent to be contacted",
      };
      setError(
        `Please enter ${labels[String(issue?.path[0])] ?? "valid details"}.`,
      );
      return;
    }
    if (result.data.website) {
      setError("Unable to prepare this request. Please contact us directly.");
      return;
    }
    const url = buildWhatsAppUrl(
      contact.whatsapp.href,
      enquiryMessage({
        ...result.data,
        time: String(data.get("time")),
        followUp: data.get("followUp") === "on",
      }),
    );
    setError("");
    setDraft(url);
  }
  return (
    <section id="contact" className="contact-section section-space">
      <Container className="contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">
            <span /> YOUR FIRST STEP STARTS HERE
          </p>
          <h2 className="section-heading">
            Let’s make room
            <br />
            for <em>your future.</em>
          </h2>
          <p>
            A question, a goal, or simply a place to start. Tell us what’s on
            your mind, and let’s take the next step together.
          </p>
          <div className="contact-methods">
            <a href={contact.phone.href}>
              <Phone size={20} />
              <div>
                <span>A CONVERSATION AWAY</span>
                <strong>{contact.phone.display}</strong>
              </div>
            </a>
            <a href={`mailto:${contact.email.primary}`}>
              <Mail size={20} />
              <div>
                <span>DROP US A NOTE</span>
                <strong>{contact.email.primary}</strong>
              </div>
            </a>
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} />
              <div>
                <span>KEEP IT SIMPLE</span>
                <strong>Connect on WhatsApp</strong>
              </div>
            </a>
          </div>
          <div className="contact-note">
            <Check size={18} />
            <p>
              Personal details stay on your device until you choose to send your
              message on WhatsApp.
            </p>
          </div>
        </div>
        <div className="contact-form-card">
          {draft && (
            <div className="enquiry-ready" role="status">
              <div className="ready-icon">
                <Check size={28} />
              </div>
              <p className="eyebrow">YOUR NEXT STEP</p>
              <h3>Your message is ready.</h3>
              <p>
                Open WhatsApp, review your details, then tap{" "}
                <strong>Send</strong> to complete your enquiry. Smita can
                confirm the consultation time with you there.
              </p>
              <a
                href={draft}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
                data-testid="link-contact-whatsapp-ready"
              >
                <MessageCircle size={18} /> Open WhatsApp to send
              </a>
              <button
                className="button-text"
                onClick={() => setDraft("")}
                data-testid="button-contact-another"
              >
                Edit my details
              </button>
              <p className="ready-note">Your enquiry has not been sent yet.</p>
            </div>
          )}
          <form onSubmit={submit} noValidate hidden={Boolean(draft)}>
            <p className="eyebrow">LET’S GET TO KNOW YOU</p>
            <h3>Start a conversation.</h3>
            <p className="form-intro">
              A few details to make our first conversation meaningful.
            </p>
            <div className="form-row">
              <label>
                Full name <span aria-hidden="true">*</span>
                <input
                  name="name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={120}
                  placeholder="Your full name"
                  required
                  data-testid="input-contact-name"
                />
              </label>
              <label>
                Phone number <span aria-hidden="true">*</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  minLength={8}
                  maxLength={20}
                  placeholder="Your phone number"
                  required
                  data-testid="input-contact-phone"
                />
              </label>
            </div>
            <label>
              Email address <span className="optional">(optional)</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={160}
                placeholder="you@example.com"
                data-testid="input-contact-email"
              />
            </label>
            <div className="form-row">
              <label>
                I’d like help with <span aria-hidden="true">*</span>
                <span className="select-wrap">
                  <select
                    name="interest"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    required
                    data-testid="select-contact-interest"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {siteConfig.services
                      .filter((item) => item.selectable !== false)
                      .map((item) => (
                        <option key={item.slug} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
              <label>
                Best time to connect
                <span className="select-wrap">
                  <select name="time" defaultValue="Anytime">
                    <option>Anytime</option>
                    <option>Morning (9 am–12 pm)</option>
                    <option>Afternoon (12–5 pm)</option>
                    <option>Evening (5–7 pm)</option>
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
            </div>
            <label>
              What are you planning for? <span aria-hidden="true">*</span>
              <textarea
                name="message"
                rows={3}
                minLength={5}
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="A goal, a question, or a little about your plans…"
                required
                data-testid="textarea-contact-message"
              />
            </label>
            <div className="honeypot" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="form-check">
              <input
                name="consent"
                type="checkbox"
                required
                data-testid="checkbox-contact-consent"
              />
              <span>
                I agree to {business.name} contacting me about this enquiry.{" "}
                <a href="/privacy-policy">Privacy policy</a>
              </span>
            </label>
            <label className="form-check">
              <input name="followUp" type="checkbox" />
              <span>
                You may follow up with me about this enquiry after our
                conversation. <span className="optional">(optional)</span>
              </span>
            </label>
            {error && (
              <p
                className="form-error"
                role="alert"
                data-testid="status-contact-error"
              >
                {error}
              </p>
            )}
            <button
              className="button-primary form-submit"
              type="submit"
              data-testid="button-contact-submit"
            >
              <MessageCircle size={18} /> Prepare my WhatsApp enquiry
            </button>
            <p className="form-footnote">
              Review your message before you send. No obligation, just a
              conversation.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
