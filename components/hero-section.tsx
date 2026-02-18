"use client";

import Link from "next/link";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function HeroSection() {
  const { ref: logoRef, isVisible: logoVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: taglineRef, isVisible: taglineVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/Workshop-logo-backround.png"
        alt="Workshop background"
        fill
        className="absolute inset-0 object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#4a7c8a]/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Logo */}
        <div
          ref={logoRef}
          className={`mb-8 flex justify-center transition-all duration-1000 ease-out ${
            logoVisible
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-12 scale-95"
          }`}
        >
          <Image
            src="/new-workshop-logo.png"
            alt="Workshop Logo"
            width={400}
            height={160}
            className="h-auto object-contain"
            priority
          />
        </div>

        {/* Tagline */}
        <div
          ref={taglineRef}
          className={`transition-all duration-1000 delay-300 ease-out ${
            taglineVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-white text-2xl md:text-3xl italic mt-12">
            The Non-Profit Behind The
          </p>
          <p className="text-2xl md:text-3xl mt-2">
            <Link
              href="https://www.workshopschool.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7cc142] hover:underline"
            >
              Workshop School
            </Link>
            <span className="text-white"> and </span>
            <Link href="https://www.workshopu.org/" target="_blank" rel="noopener noreferrer" className="text-[#7cc142] hover:underline">
              Workshop U
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
