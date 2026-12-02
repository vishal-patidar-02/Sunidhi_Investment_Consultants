import { ClipboardList, HeartHandshake, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";

export function ContinuingCare() {
  return (
    <section id="why-us" className="care-section section-space">
      <Container>
        <div className="care-heading">
          <p className="eyebrow">
            <span /> MORE THAN A SINGLE CONVERSATION
          </p>
          <h2 className="section-heading">
            Good guidance
            <br />
            <em>stays with you.</em>
          </h2>
          <p>
            From your first question to your next milestone, keep the
            conversation going in a way that works for you.
          </p>
        </div>
        <div className="care-grid">
          {[
            {
              icon: MessageCircle,
              title: "First, we listen.",
              text: "Share your goals, your questions and what matters to your family. Let’s understand the bigger picture together.",
            },
            {
              icon: ClipboardList,
              title: "Then, we make it clear.",
              text: "Discuss suitable options, understand the details and agree on practical next steps for your investment or protection needs.",
            },
            {
              icon: HeartHandshake,
              title: "And we stay connected.",
              text: "Have a question after your visit? Request a follow-up or share feedback directly with Smita on WhatsApp.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div className="care-icon">
                <Icon size={26} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="care-followup">
          <div>
            <MessageCircle size={22} />
            <p>
              Already had a conversation with us?
              <span>Tell us how it went, or ask for the next step.</span>
            </p>
          </div>
          <Link className="button-outline" href="/feedback">
            Share your visit feedback
          </Link>
          <a
            className="button-text"
            href={`${siteConfig.contact.whatsapp.href}?text=${encodeURIComponent("Hello Smita ji, I would like to arrange a follow-up after my consultation. My name is: ")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Request a follow-up
          </a>
        </div>
      </Container>
    </section>
  );
}
