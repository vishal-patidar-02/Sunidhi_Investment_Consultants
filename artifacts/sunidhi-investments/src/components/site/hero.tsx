import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout";
import { PortraitPicture } from "./portrait-picture";

const slides = [
  {
    image: "/images/goals/investment.webp",
    alt: "A growing plant on a stack of coins in the morning light",
    category: "GROW WITH PURPOSE",
    title: "Small steps today. A stronger tomorrow.",
    copy: "Mutual funds, SIPs & portfolio planning",
  },
  {
    image: "/images/goals/education.webp",
    alt: "Graduates celebrating an important education milestone",
    category: "MAKE ROOM FOR BIG DREAMS",
    title: "Their next chapter starts with your plan.",
    copy: "Child education & goal-based planning",
  },
  {
    image: "/images/goals/retirement.webp",
    alt: "A peaceful mountain lake framed by forests and mountain peaks",
    category: "LOOK FORWARD TO MORE",
    title: "A future with time for what you love.",
    copy: "Retirement & long-term wealth planning",
  },
];

export function Hero({ onContactClick }: { onContactClick: () => void }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!media.matches);
    const change = () => setPlaying(!media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!playing || interacting) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) setActive((value) => (value + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [playing, interacting]);
  const select = (index: number) => {
    setActive((index + slides.length) % slides.length);
    setPlaying(false);
  };
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <Container className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow reveal">
            <span /> FINANCIAL PLANNING, MADE PERSONAL
          </p>
          <h1 id="hero-heading" className="reveal reveal-delay-1">
            A little planning.
            <br />A world of
            <br />
            <em>possibilities.</em>
          </h1>
          <p className="hero-description reveal reveal-delay-2">
            For the life you’re building. And the people you’re building it for.
            Bring your goals to life with thoughtful investment and insurance
            guidance.
          </p>
          <div className="hero-actions reveal reveal-delay-3">
            <button
              onClick={onContactClick}
              className="button-primary"
              data-testid="button-hero-consultation"
            >
              <CalendarDays size={18} /> Let’s plan your future
            </button>
            <a href="#planner" className="button-text">
              Explore your possibilities
            </a>
          </div>
          <div className="hero-advisor reveal reveal-delay-4">
            <PortraitPicture className="hero-avatar" sizes="46px" />
            <div>
              <p>
                Personal guidance by <strong>Smita Tapadia</strong>
              </p>
              <span>Helping 1,900+ families plan with confidence</span>
            </div>
          </div>
        </div>
        <div
          className="hero-visual"
          role="region"
          aria-roledescription="carousel"
          aria-label="Financial goals in pictures"
          tabIndex={0}
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocusCapture={() => setInteracting(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setInteracting(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              select(active + (event.key === "ArrowRight" ? 1 : -1));
            }
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`hero-slide ${active === index ? "is-active" : ""}`}
              aria-hidden={active !== index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                width={900}
                height={1000}
                fetchPriority={index === 0 ? "high" : undefined}
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="hero-image-shade" />
              <div className="hero-image-copy">
                <p>{slide.category}</p>
                <h2>{slide.title}</h2>
                <span>{slide.copy}</span>
              </div>
            </div>
          ))}
          <div className="hero-image-badge">
            <span className="badge-check">
              <Check size={13} strokeWidth={3} />
            </span>{" "}
            Your goals. Our guidance.
          </div>
          <button
            className="carousel-play"
            onClick={() => setPlaying(!playing)}
            aria-label={
              playing ? "Pause picture carousel" : "Play picture carousel"
            }
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <div className="hero-carousel-controls">
            <div className="carousel-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  aria-label={`Show picture ${index + 1}: ${slide.copy}`}
                  aria-pressed={index === active}
                  className={active === index ? "is-active" : ""}
                  onClick={() => select(index)}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className="carousel-step">
              <button
                onClick={() => select(active - 1)}
                aria-label="Previous picture"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => select(active + 1)}
                aria-label="Next picture"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </Container>
      <Container>
        <div className="hero-footnote">
          <span>INVEST IN WHAT MATTERS</span>
          <div />
          <p>
            A child’s education. A protected family. A retirement on your terms.
          </p>
        </div>
      </Container>
    </section>
  );
}
