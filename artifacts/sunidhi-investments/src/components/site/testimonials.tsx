import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Quote,
} from "lucide-react";
import { Container } from "@/components/layout";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  const [viewport, api] = useEmblaCarousel({ align: "start", loop: false });
  const [selected, setSelected] = useState(0);
  const [canNext, setCanNext] = useState(true);
  const [snaps, setSnaps] = useState<number[]>([]);
  const sync = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
    setCanNext(api.canScrollNext());
    setSnaps(api.scrollSnapList());
  }, [api]);
  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);
  return (
    <section id="testimonials" className="stories-section section-space">
      <Container>
        <div className="section-intro">
          <div>
            <p className="eyebrow">
              <span /> PEOPLE. PLANS. PEACE OF MIND.
            </p>
            <h2 className="section-heading">
              The best part of our story?
              <br />
              <em>The people in it.</em>
            </h2>
          </div>
          <a
            href={siteConfig.contact.googleReviews.href}
            target="_blank"
            rel="noopener noreferrer"
            className="button-text"
            data-testid="link-google-reviews"
          >
            <MessageSquareQuote size={18} /> Read more on Google
          </a>
        </div>
        <div
          className="stories-carousel"
          aria-label="Client testimonials"
          aria-roledescription="carousel"
          role="region"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              event.key === "ArrowRight"
                ? api?.scrollNext()
                : api?.scrollPrev();
            }
          }}
        >
          <div ref={viewport} className="stories-viewport">
            <div className="stories-track">
              {siteConfig.testimonials.map((testimonial, index) => (
                <div
                  className="story-slide"
                  key={testimonial.personName}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${siteConfig.testimonials.length}`}
                >
                  <article className="story-card">
                    <Quote
                      className="story-quote"
                      size={30}
                      strokeWidth={1.3}
                    />
                    <p className="story-service">{testimonial.serviceTaken}</p>
                    <blockquote>{testimonial.feedback}</blockquote>
                    <div className="story-person">
                      <span>{testimonial.logoText}</span>
                      <div>
                        <h3>{testimonial.personName}</h3>
                        <p>{testimonial.organizationName}</p>
                        {testimonial.role && <p>{testimonial.role}</p>}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <div className="stories-controls">
            <p>Personal experiences, shared by our clients.</p>
            <div className="story-dots">
              {snaps.map((_, index) => (
                <button
                  key={index}
                  className={selected === index ? "is-active" : ""}
                  aria-label={`Show testimonial group ${index + 1}`}
                  aria-pressed={selected === index}
                  onClick={() => api?.scrollTo(index)}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className="carousel-step">
              <button
                onClick={() => api?.scrollPrev()}
                disabled={selected === 0}
                aria-label="Previous testimonials"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => api?.scrollNext()}
                disabled={!canNext}
                aria-label="Next testimonials"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
