import { BadgeCheck, Check, GraduationCap, Linkedin } from "lucide-react";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { PortraitPicture } from "./portrait-picture";

export function About() {
  const { contact } = siteConfig;
  return (
    <section id="about" className="section-space about-section">
      <Container className="about-layout">
        <div className="about-image">
          <PortraitPicture className="portrait-image" />
          <div className="advisor-signature">
            <span>YOUR PARTNER IN PLANNING</span>
            <strong>Smita Tapadia</strong>
            <p>Founder, Sunidhi Investments Consultancy</p>
          </div>
          <div className="about-quote">
            Thoughtful planning.
            <br />
            Personal guidance.
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">
            <span /> A PERSON BEHIND YOUR PLAN
          </p>
          <h2 className="section-heading">
            Big decisions deserve
            <br />
            <em>a personal touch.</em>
          </h2>
          <p>
            Behind every investment is a reason. A family to protect, a dream to
            work towards, or a future to look forward to. That’s where our
            conversation begins.
          </p>
          <p>
            Led by <strong>Smita Tapadia</strong>, Sunidhi brings investment,
            insurance and life’s important milestones into one thoughtful
            planning conversation. Clear explanations. Practical next steps.
            Guidance as your priorities change.
          </p>
          <div className="credential-list" aria-label="Education and expertise">
            <div>
              <GraduationCap size={22} />
              <div>
                <h3>MBA in Finance</h3>
                <p>Devi Ahilya Vishwavidyalaya (DAVV), Indore</p>
              </div>
            </div>
            <div>
              <BadgeCheck size={22} />
              <div>
                <h3>Executive Programme in Marketing Strategy</h3>
                <p>Indian Institute of Management, Lucknow</p>
              </div>
            </div>
          </div>
          <div className="about-specialties">
            <span>
              <Check size={15} /> Life & health insurance
            </span>
            <span>
              <Check size={15} /> Education & retirement planning
            </span>
          </div>
          <a
            href={contact.linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="button-text"
          >
            <Linkedin size={17} /> Get to know Smita on LinkedIn
          </a>
        </div>
      </Container>
    </section>
  );
}
