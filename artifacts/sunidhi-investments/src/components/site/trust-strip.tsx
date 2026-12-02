import {
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout";
const points = [
  {
    icon: Users,
    title: "1,900+ families",
    copy: "A personal approach to every plan",
  },
  {
    icon: GraduationCap,
    title: "Knowledge that guides",
    copy: "MBA Finance · IIM Lucknow programme",
  },
  {
    icon: ShieldCheck,
    title: "Protection comes first",
    copy: "Life, health & family security",
  },
  {
    icon: HeartHandshake,
    title: "Here for the long term",
    copy: "A conversation that continues",
  },
];
export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Our approach">
      <Container className="trust-grid">
        {points.map(({ icon: Icon, title, copy }) => (
          <div className="trust-item" key={title}>
            <Icon size={28} strokeWidth={1.4} />
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
