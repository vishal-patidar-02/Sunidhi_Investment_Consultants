import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { Link } from "wouter";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { requestConsultation } from "@/lib/contact-intent";

const groups = [
  { name: "All services", slugs: null },
  {
    name: "Invest & grow",
    slugs: [
      "portfolio-management",
      "wealth-management",
      "mutual-fund-advisory",
      "sip-planning",
      "tax-saving-investments",
    ],
  },
  {
    name: "Protect your family",
    slugs: [
      "term-insurance",
      "mediclaim-health-insurance",
      "personal-accident-insurance-claims-assistance",
      "warehouse-other-general-insurance-solutions",
    ],
  },
  {
    name: "Plan your milestones",
    slugs: [
      "retirement-planning",
      "child-education-planning",
      "loan-assistance",
    ],
  },
];
const featured = [
  "mutual-fund-advisory",
  "portfolio-management",
  "mediclaim-health-insurance",
  "retirement-planning",
  "child-education-planning",
  "term-insurance",
];
export function Services() {
  const [group, setGroup] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const services = siteConfig.services.filter(
    (service) => service.selectable !== false,
  );
  const visible =
    group > 0
      ? services.filter((service) =>
          (groups[group].slugs as string[]).includes(service.slug),
        )
      : expanded
        ? services
        : featured.map((slug) =>
            services.find((service) => service.slug === slug)!,
          );
  return (
    <section id="services" className="services-section section-space">
      <Container>
        <div className="section-intro">
          <div>
            <p className="eyebrow">
              <span /> A PLAN FOR EVERY PART OF LIFE
            </p>
            <h2 className="section-heading">
              Different goals.
              <br />
              <em>One trusted relationship.</em>
            </h2>
          </div>
          <p>
            Build your wealth. Protect your loved ones. Prepare for what comes
            next. Find the guidance that fits your life.
          </p>
        </div>
        <div
          className="service-filters"
          role="group"
          aria-label="Filter financial services"
        >
          {groups.map(({ name }, index) => (
            <button
              key={name}
              onClick={() => setGroup(index)}
              aria-pressed={group === index}
              className={group === index ? "selected" : ""}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="services-grid">
          {visible.map(({ slug, title, description, icon: Icon }) => (
            <article className="service-tile" key={slug}>
              <div className="service-tile-top">
                <div className="service-tile-icon">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <Link
                  href={`/services/${slug}`}
                  className="service-detail-icon"
                  aria-label={`Learn about ${title}`}
                >
                  <Plus size={20} />
                </Link>
              </div>
              <h3>
                <Link href={`/services/${slug}`}>{title}</Link>
              </h3>
              <p>{description}</p>
              <button
                className="service-consult"
                onClick={() => requestConsultation(title)}
                data-testid={`link-service-${slug}`}
              >
                Let’s discuss{" "}
                {title === "Mediclaim & Health Insurance"
                  ? "health cover"
                  : "your goals"}
              </button>
            </article>
          ))}
        </div>
        {group === 0 && (
          <div className="services-more">
            <button
              className="button-outline"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              data-testid="button-toggle-services"
            >
              {expanded ? "Show featured services" : "Explore all 12 services"}
              <ChevronDown size={16} className={expanded ? "rotate-180" : ""} />
            </button>
            <span>
              Not sure where to start?{" "}
              <a href="#contact">We’ll help you find your first step.</a>
            </span>
          </div>
        )}
      </Container>
    </section>
  );
}
