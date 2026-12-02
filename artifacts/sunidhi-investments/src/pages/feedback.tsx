import { type FormEvent, useState } from "react";
import { Check, HeartHandshake, MessageCircle, Star } from "lucide-react";
import { Link } from "wouter";
import { Container } from "@/components/layout";
import { Logo } from "@/components/site/logo";
import { DocumentHead } from "@/components/seo/document-head";
import { pageSeo } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    if (!rating) {
      setError("Please choose a rating for your visit.");
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    if (name.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (data.get("website")) {
      setError("Unable to prepare this feedback. Please contact us directly.");
      return;
    }
    setDraft(
      buildWhatsAppUrl(
        siteConfig.contact.whatsapp.href,
        [
          "POST-VISIT FEEDBACK — SUNIDHI",
          "Hello Smita ji, here is my feedback about our consultation.",
          "",
          `Name: ${name}`,
          `Experience: ${rating}/5`,
          ...(data.get("visitDate")
            ? [`Visit date: ${data.get("visitDate")}`]
            : []),
          `Feedback: ${String(data.get("feedback") ?? "").trim() || "No additional comments."}`,
          `Follow-up requested: ${data.get("followUp") === "on" ? "Yes, please contact me about my consultation." : "No."}`,
          "I consent to sharing this feedback with Sunidhi on WhatsApp. Please keep it private.",
        ].join("\n"),
      ),
    );
    setError("");
  }
  return (
    <div className="feedback-page">
      <DocumentHead seo={pageSeo.feedback} />
      <Container>
        <header className="feedback-header">
          <Link href="/">
            <Logo variant="header" />
          </Link>
          <Link href="/" className="button-text">
            Back to website
          </Link>
        </header>
        <main className="feedback-layout">
          <div>
            <div className="feedback-symbol">
              <HeartHandshake size={35} strokeWidth={1.3} />
            </div>
            <p className="eyebrow">THANK YOU FOR YOUR TIME</p>
            <h1 className="section-heading">
              Your experience
              <br />
              <em>helps us grow.</em>
            </h1>
            <p>
              We’d love to know how your conversation with Smita went. Share
              what helped, what could be better, or request a follow-up.
            </p>
            <p>
              Your feedback goes directly to Smita on WhatsApp. It isn’t
              published as a testimonial.
            </p>
            <div className="feedback-privacy">
              <Check size={18} />
              Personal. Private. Appreciated.
            </div>
          </div>
          <div className="contact-form-card">
            {draft && (
              <div className="enquiry-ready" role="status">
                <div className="ready-icon">
                  <Check size={28} />
                </div>
                <h2>Your feedback is ready.</h2>
                <p>
                  Open WhatsApp and tap Send to share your feedback with Smita.
                  Your message has not been sent yet.
                </p>
                <a
                  className="button-primary"
                  href={draft}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} /> Send on WhatsApp
                </a>
                <button className="button-text" onClick={() => setDraft("")}>
                  Edit my feedback
                </button>
              </div>
            )}
            <form onSubmit={submit} noValidate hidden={Boolean(draft)}>
              <h2>How was your visit?</h2>
              <p className="form-intro">
                A minute of your time makes a difference.
              </p>
              <fieldset className="rating-fieldset">
                <legend>
                  Your overall experience <span aria-hidden="true">*</span>
                </legend>
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <label key={value}>
                      <input
                        type="radio"
                        name="rating"
                        value={value}
                        checked={rating === value}
                        required
                        onChange={() => setRating(value)}
                        aria-label={`${value} out of 5 stars`}
                      />
                      <Star
                        size={34}
                        fill={value <= rating ? "currentColor" : "none"}
                      />
                    </label>
                  ))}
                </div>
                <p aria-live="polite">
                  {rating
                    ? [
                        "",
                        "Needs improvement",
                        "Could be better",
                        "Good",
                        "Very good",
                        "Excellent",
                      ][rating]
                    : "Select a rating"}
                </p>
              </fieldset>
              <label>
                Your name <span aria-hidden="true">*</span>
                <input
                  name="name"
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                />
              </label>
              <label>
                Visit date <span className="optional">(optional)</span>
                <input type="date" name="visitDate" />
              </label>
              <label>
                Anything you’d like to share?{" "}
                <span className="optional">(optional)</span>
                <textarea
                  name="feedback"
                  rows={4}
                  maxLength={1500}
                  placeholder="What worked well? What could we do better?"
                />
              </label>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="form-check">
                <input type="checkbox" name="followUp" />
                <span>I’d like a follow-up about my consultation.</span>
              </label>
              <label className="form-check">
                <input type="checkbox" name="consent" required />
                <span>
                  I agree to sharing my feedback with Sunidhi through WhatsApp.{" "}
                  <Link href="/privacy-policy">Privacy policy</Link>
                </span>
              </label>
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <button className="button-primary form-submit" type="submit">
                <MessageCircle size={18} /> Prepare my feedback
              </button>
              <p className="form-footnote">
                You can review your message before you send it.
              </p>
            </form>
          </div>
        </main>
      </Container>
    </div>
  );
}
