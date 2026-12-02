import { useEffect, useState } from "react";

export type HeroProductSlide = {
  id: string;
  src: string;
  alt: string;
};

type HeroProductCarouselProps = {
  slides: HeroProductSlide[];
  label: string;
};

function relativeDepth(
  index: number,
  activeIndex: number,
  total: number,
): "active" | "next" | "prev" | "back" {
  if (index === activeIndex) return "active";
  if (index === (activeIndex + 1) % total) return "next";
  if (index === (activeIndex - 1 + total) % total) return "prev";
  return "back";
}

export function HeroProductCarousel({ slides, label }: HeroProductCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;

  return (
    <div
      className="home-hero__carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="home-hero__carousel-stage">
        <div className="home-hero__carousel-glow" aria-hidden="true" />
        {slides.map((slide, index) => {
          const depth = relativeDepth(index, activeIndex, slides.length);
          return (
            <figure
              key={slide.id}
              className={`home-hero__product home-hero__product--${depth} home-hero__product--${slide.id}`}
              aria-hidden={depth !== "active"}
            >
              <img
                src={slide.src}
                alt={depth === "active" ? slide.alt : ""}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </figure>
          );
        })}
      </div>
    </div>
  );
}
