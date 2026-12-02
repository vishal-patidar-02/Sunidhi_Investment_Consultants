import {
  CalendarDays,
  ChevronUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLocation } from "wouter";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { Logo } from "./logo";
import "./footer.css";

const quickLinks = [
  { label: "Our story", href: "#about" },
  { label: "Our services", href: "#services" },
  { label: "Plan your goals", href: "#planner" },
  { label: "Client stories", href: "#testimonials" },
  { label: "Common questions", href: "#faqs" },
  { label: "Visit feedback", href: "/feedback" },
];

const featuredServices = [
  { slug: "portfolio-management", label: "Portfolio management" },
  { slug: "mutual-fund-advisory", label: "Mutual fund guidance" },
  { slug: "mediclaim-health-insurance", label: "Health insurance" },
  { slug: "term-insurance", label: "Life & term insurance" },
  { slug: "retirement-planning", label: "Retirement planning" },
  { slug: "child-education-planning", label: "Child education planning" },
];

export function Footer() {
  const { business, contact, services, socialLinks } = siteConfig;
  const [location] = useLocation();
  const prefix = location === "/" ? "" : "/";
  const availableServices = featuredServices.filter(({ slug }) =>
    services.some(
      (service) => service.slug === slug && service.selectable !== false,
    ),
  );

  return (
    <footer className="site-footer" aria-label="Site footer">
      <Container>
        <section
          className="footer-invitation"
          aria-labelledby="footer-invitation-heading"
        >
          <div>
            <p className="footer-eyebrow">
              A CONVERSATION CAN CHANGE WHAT COMES NEXT
            </p>
            <h2 id="footer-invitation-heading">
              Your next chapter
              <br />
              starts with <em>a plan.</em>
            </h2>
          </div>
          <div className="footer-invitation-actions">
            <p>
              Bring your questions. Share your goals.
              <br />
              Let’s find your next step, together.
            </p>
            <a
              href={`${prefix}#contact`}
              className="footer-consultation"
              data-testid="link-footer-consultation"
            >
              <CalendarDays size={18} aria-hidden="true" />
              Book a consultation
            </a>
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Prefer a message? Let’s chat.
            </a>
          </div>
        </section>

        <div className="footer-main">
          <div className="footer-brand">
            <a
              href={`${prefix}#home`}
              className="footer-brand-link"
              aria-label={`${business.name} home`}
              data-testid="link-footer-logo"
            >
              <Logo variant="footer" light />
            </a>
            <p className="footer-brand-description">
              Personal financial guidance for the life you’re building and the
              people who matter most.
            </p>
            <p className="footer-brand-tagline">
              Invest wisely. Live peacefully.
            </p>
            <div
              className="footer-socials"
              role="group"
              aria-label="Connect with Sunidhi"
            >
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={`Connect via ${label}`}
                  title={label}
                  data-testid={`link-footer-${label.toLowerCase()}`}
                >
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-column" aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul>
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href.startsWith("/") ? href : `${prefix}${href}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Footer financial services">
            <h3>For every life stage</h3>
            <ul>
              {availableServices.map(({ slug, label }) => (
                <li key={slug}>
                  <a
                    href={`/services/${slug}`}
                    data-testid={`link-footer-service-${slug}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`${prefix}#services`} className="footer-all-services">
              Explore all services
            </a>
          </nav>

          <div className="footer-column footer-contact">
            <h3>Let’s connect</h3>
            <a
              href={contact.phone.href}
              className="footer-contact-link footer-phone"
            >
              <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
              <span>{contact.phone.display}</span>
            </a>
            <a
              href={`mailto:${contact.email.primary}`}
              className="footer-contact-link"
            >
              <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
              <span>{contact.email.primary}</span>
            </a>
            <address>
              <a
                href={contact.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
                data-testid="link-footer-address"
              >
                <MapPin size={19} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  {contact.address.lines.slice(1).map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </a>
            </address>
            <a
              href={contact.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-directions"
            >
              Get directions
            </a>
            <p className="footer-visit-note">
              Please call ahead to arrange your visit.
            </p>
          </div>
        </div>

        <div className="footer-disclosure">
          <ShieldCheck size={19} strokeWidth={1.5} aria-hidden="true" />
          <p>
            Mutual fund investments are subject to market risks. Returns,
            insurance claims and loan approvals are subject to the relevant
            product, provider and terms.
          </p>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.name}.
          </p>
          <nav aria-label="Legal information">
            <a href="/privacy-policy">Privacy policy</a>
            <span aria-hidden="true" />
            <a href="/terms-disclaimer">Terms & disclaimer</a>
          </nav>
          <a href={`${prefix}#home`} className="footer-back-top">
            Back to top
            <ChevronUp size={16} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
