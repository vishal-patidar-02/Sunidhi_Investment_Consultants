import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Menu, Phone } from "lucide-react";
import { useLocation } from "wouter";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { Logo } from "./logo";
import { MobileNavigation } from "./mobile-navigation";

export function Header({ onContactClick }: { onContactClick: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [location] = useLocation();
  const prefix = location === "/" ? "" : "/";
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && setActiveSection(entry.target.id),
        ),
      { rootMargin: "-20% 0px -65% 0px" },
    );
    siteConfig.navigation.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [location]);
  return (
    <>
      <div className="utility-bar">
        <Container>
          <p>A thoughtful plan. A more confident tomorrow.</p>
          <a href={siteConfig.contact.phone.href}>
            <Phone size={13} /> {siteConfig.contact.phone.display}
          </a>
          <a
            href={siteConfig.contact.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={13} /> Indore, India
          </a>
        </Container>
      </div>
      <header className="site-header">
        <Container className="header-inner">
          <a
            href={`${prefix}#home`}
            aria-label="Sunidhi Investments Consultancy home"
            data-testid="link-logo"
          >
            <Logo variant="header" />
          </a>
          <nav className="desktop-navigation" aria-label="Main navigation">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={`${prefix}${item.href}`}
                className={`nav-link ${activeSection === item.href.slice(1) ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            onClick={onContactClick}
            className="button-primary header-consultation"
            data-testid="button-header-consultation"
          >
            <CalendarDays size={16} /> Book a consultation
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            data-testid="button-mobile-menu"
          >
            <Menu size={24} />
          </button>
        </Container>
        {menuOpen && (
          <MobileNavigation
            onClose={() => setMenuOpen(false)}
            onContactClick={onContactClick}
          />
        )}
      </header>
    </>
  );
}
