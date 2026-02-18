"use client";

import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function MissionSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section className="bg-[#8cbfc6] py-16 px-4">
      <div
        ref={ref}
        className={`container mx-auto max-w-4xl text-center transition-all duration-1000 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-12"
        }`}
      >
        <p className="text-[#2d7a8c] text-xl md:text-2xl leading-relaxed italic font-medium">
          Here at Workshop Learning, we strive to empower young adults to pursue
          a life of security, connection, and purpose. We accomplish this by
          centering real-world learning, robust community, and personal growth
          in our students&apos; learning experience.
        </p>
      </div>
    </section>
  );
}
