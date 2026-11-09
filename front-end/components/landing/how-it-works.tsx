import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { formatNaira } from "@/lib/format";
import { cn } from "@/lib/utils";

import { JourneyMotion } from "./journey-motion";
import { CONTAINER, EYEBROW, Num, SECTION_HEADING } from "./shared";

// Photos are free Pexels images (16830912, 34705724, 14305368).
// They must not be presented as Lumora customers or endorsements.

const LISTING = `80 broilers · ${formatNaira(3500, "kg")} · Thu`;
const PAYOUT = formatNaira(323400);
const PAID = `Paid · 92.4 kg × ${formatNaira(3500, "kg")}`;
const SHADES = ["#0E2E23", "#133A2D", "#18463A", "#1F5C45"];

function StepPhoto({
  src,
  alt,
  position,
  strip,
}: {
  src: string;
  alt: string;
  position: string;
  strip: ReactNode;
}) {
  return (
    <div className="relative h-full min-h-56 overflow-hidden rounded-[20px] md:min-h-[380px]">
      <Image
        data-journey-photo
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 769px) 43vw, 100vw"
        className={cn("object-cover", position)}
      />
      <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white px-3.5 py-3 font-num text-sm leading-5 text-[#17221D]">
        {strip}
      </div>
    </div>
  );
}

function Step({
  index,
  title,
  tags,
  copy,
  photo,
  strip,
}: {
  index: number;
  title: [string, string];
  tags: string[];
  copy: ReactNode;
  photo: { src: string; alt: string; position: string };
  strip: ReactNode;
}) {
  return (
    <li
      className="journey-step sticky mb-[8vh] list-none last:mb-0"
      style={{ "--stack-index": index, "--card-shade": SHADES[index], zIndex: index + 1 } as CSSProperties}
    >
      <article
        data-journey-card
        className="grid min-h-[70vh] origin-top grid-cols-1 gap-6 overflow-hidden rounded-[28px] bg-[var(--card-shade)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)] md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:p-12"
      >
        <div className="order-2 flex min-w-0 flex-col justify-center md:order-1">
          <span
            data-journey-enter
            aria-hidden="true"
            className="font-num text-[72px] leading-none font-medium text-white/25 md:text-[96px]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            data-journey-enter
            className="mt-4 font-display text-[36px] leading-[0.98] font-medium tracking-[-0.035em] text-balance md:mt-5 md:text-[56px]"
          >
            <span className="block text-[#F2F3EF]">{title[0]}</span>
            <span className="mt-1 block text-[#B2D2C3]">{title[1]}</span>
          </h3>
          <div data-journey-enter className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 px-3 py-1.5 text-xs leading-4 text-[#F2F3EF]"
              >
                {tag}
              </span>
            ))}
          </div>
          <p
            data-journey-enter
            className="mt-5 flex max-w-[38rem] items-start gap-3 text-base leading-6 text-[#F2F3EF]/90 md:text-lg md:leading-7"
          >
            <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-[1px] bg-[#F2C14E]" />
            <span>{copy}</span>
          </p>
        </div>
        <div data-journey-enter className="order-1 h-full min-h-56 md:order-2 md:min-h-[380px]">
          <StepPhoto {...photo} strip={strip} />
        </div>
      </article>
    </li>
  );
}

const BUYER_PHOTO = {
  src: "/images/step-buyer.jpg",
  alt: "A smiling man carrying a live chicken and a bag through a covered market",
  position: "object-[85%_30%]",
};
const FARMER_PHOTO = {
  src: "/images/step-farmer.jpg",
  alt: "A farmer in a straw hat holding fresh tomatoes in a green field",
  position: "object-[28%_0%]",
};
const SCALE_PHOTO = {
  src: "/images/step-scale.jpg",
  alt: "Hands weighing goods on a dial scale at an outdoor market",
  position: "object-[50%_40%]",
};

export function HowItWorks() {
  return (
    <JourneyMotion>
      <div className={CONTAINER}>
        <p className={cn(EYEBROW, "text-sage")}>How it works</p>
        <h2 className={cn(SECTION_HEADING, "mt-1 text-paper")}>
          From posted bid to paid delivery.
        </h2>
        <p className="mt-1 text-sage">One example delivery, from Rayfield to Bukuru.</p>
      </div>

      <ol data-journey-track className="mx-auto mt-10 w-full max-w-[1200px] space-y-0 px-6">
        <Step
          index={0}
          title={["Buyers post", "what they need"]}
          tags={["Price per kg", "Quantity", "Day", "Money locked first"]}
          copy={
            <>
              Restaurant A in Rayfield posts <Num>80</Num> live broilers a day at{" "}
              <Num>{formatNaira(3500, "kg")}</Num>.
            </>
          }
          photo={BUYER_PHOTO}
          strip={LISTING}
        />
        <Step
          index={1}
          title={["Farmers book", "in one tap"]}
          tags={["Buyers near you", "Distance", "Instant booking"]}
          copy={
            <>
              Amina in Bukuru books <Num>30</Num> birds for Thursday, and capacity drops to{" "}
              <Num>50</Num> for everyone else.
            </>
          }
          photo={FARMER_PHOTO}
          strip={<>Bukuru · 30 birds · Thursday</>}
        />
        <Step
          index={2}
          title={["Deliver", "and weigh"]}
          tags={["Scale photo", "Weight on record", "Address shown after booking"]}
          copy={<>The buyer records the weight.</>}
          photo={SCALE_PHOTO}
          strip={<>92.4 kg · Weight recorded</>}
        />
        <Step
          index={3}
          title={["Code releases", "the payment"]}
          tags={["One-time code", "Paid on the spot", "1.5% fee"]}
          copy={<>Amina gets a bank transfer and an SMS.</>}
          photo={FARMER_PHOTO}
          strip={
            <>
              {PAYOUT} · {PAID}
            </>
          }
        />
      </ol>
    </JourneyMotion>
  );
}
