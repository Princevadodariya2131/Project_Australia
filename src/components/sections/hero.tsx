"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import { ButtonLink } from "../ui/button";

const luxEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: luxEase },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep text-ivory">
      <Image
        src="/images/hero.jpg"
        alt="AURELIA's infinity pool at golden hour, framed by palms and low timber villas"
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="object-cover [animation:kenburns_28s_ease-out_forwards] motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#071512]/95 via-[#071512]/25 to-[#071512]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_45%,transparent_0%,rgba(7,21,18,0.4)_100%)]"
      />

      <motion.div
        className="container-lux relative z-10 pb-12 pt-32 md:pb-16"
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
      >
        <div className="max-w-4xl">
          <motion.div variants={item} className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-champagne" />
            <p className="eyebrow text-champagne">An Extraordinary Escape</p>
          </motion.div>

          <motion.h1
            variants={item}
            className="serif-display mt-6 text-[clamp(2.7rem,6.8vw,6rem)] text-ivory"
          >
            Discover a World
            <span className="block italic">Beyond Ordinary.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-[0.92rem] leading-[1.9] text-ivory/70 md:text-base"
          >
            Experience exceptional hospitality, serene surroundings, and
            thoughtfully curated moments at AURELIA Luxury Resort &amp; Retreat.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <ButtonLink href="/rooms" variant="ivory" withArrow>
              Explore Our Stay
            </ButtonLink>
            <ButtonLink href="/experiences" variant="outlineLight">
              Discover Experiences
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/15 pt-5 md:mt-16"
        >
          <a
            href="#experience"
            className="group flex items-center gap-4 text-[0.55rem] font-medium uppercase tracking-[0.26em] text-ivory/55 transition-colors hover:text-ivory"
          >
            <span
              aria-hidden="true"
              className="relative block h-9 w-px overflow-hidden bg-ivory/20"
            >
              <span className="absolute inset-0 bg-champagne [animation:scroll-line_2.8s_ease-in-out_infinite]" />
            </span>
            Scroll to explore
          </a>
          <div className="hidden items-center gap-8 text-[0.55rem] uppercase tracking-[0.24em] text-ivory/40 sm:flex">
            <span>Est. 2012</span>
            <span className="h-3 w-px bg-ivory/20" />
            <span>48 Suites &amp; Villas</span>
            <span className="h-3 w-px bg-ivory/20" />
            <span>Alibaug · India</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
