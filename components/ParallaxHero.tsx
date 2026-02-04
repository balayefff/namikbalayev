"use client";

import { useEffect, useRef } from "react";

type ParallaxHeroProps = {
  image: string;
  children: React.ReactNode;
};

export default function ParallaxHero({ image, children }: ParallaxHeroProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const offset = window.scrollY * 0.3;
        node.style.backgroundPosition = `center ${offset}px`;
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section className="hero">
      <div
        ref={ref}
        className="hero-image"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="container hero-content">{children}</div>
    </section>
  );
}
