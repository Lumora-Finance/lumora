"use client";

import { type ReactNode, useRef } from "react";

import { gsap, refreshTriggers, ScrollTrigger, useGSAP } from "@/lib/gsap/effects";

const DESKTOP_TOP = 96;
const MOBILE_TOP = 72;
const DESKTOP_STEP = 28;
const MOBILE_STEP = 16;

function buildCardMotion(
  root: HTMLElement,
  cards: HTMLElement[],
  mobile: boolean,
  contextSafe: (callback: () => void) => () => void,
) {
  cards.forEach((card, index) => {
    const content = gsap.utils.toArray<HTMLElement>("[data-journey-enter]", card);
    const photo = card.querySelector<HTMLElement>("[data-journey-photo]");

    ScrollTrigger.create({
      trigger: card,
      start: "top 82%",
      once: true,
      onEnter: contextSafe(() => {
        gsap.fromTo(
          content,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.06 },
        );
      }),
    });

    if (photo) {
      gsap.fromTo(
        photo,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }

    const next = cards[index + 1];
    if (!next) return;
    const top = mobile
      ? MOBILE_TOP + (index + 1) * MOBILE_STEP
      : DESKTOP_TOP + (index + 1) * DESKTOP_STEP;

    gsap.fromTo(
      card,
      { scale: 1, y: 0, filter: "brightness(1)" },
      {
        scale: mobile ? 0.98 : 0.965,
        y: mobile ? -4 : -10,
        filter: "brightness(0.8)",
        ease: "none",
        transformOrigin: "50% 0%",
        scrollTrigger: {
          trigger: next,
          start: "top bottom",
          end: `top ${top}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  const images = Array.from(root.querySelectorAll("img"));
  const refresh = () => refreshTriggers();
  images.forEach((image) => image.addEventListener("load", refresh));
  return () => images.forEach((image) => image.removeEventListener("load", refresh));
}
/** CSS owns the sticky stack; ScrollTrigger only animates the card being covered. */
export function JourneyMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const root = scope.current;
      if (!root || !contextSafe) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-journey-card]", root);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const responsive = gsap.matchMedia();
        responsive.add(
          {
            desktop: "(min-width: 769px)",
            mobile: "(max-width: 768px)",
          },
          (context) =>
            buildCardMotion(root, cards, Boolean(context.conditions?.mobile), contextSafe),
        );
        return () => responsive.revert();
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="how-it-works"
      data-bg="field"
      data-journey
      className="relative bg-[#14201B] py-12 text-[#F2F3EF] md:py-16"
    >
      {children}
    </section>
  );
}
