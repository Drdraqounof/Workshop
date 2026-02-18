"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function WorkshopSchoolSection() {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <section id="workshop-school" className="bg-[#8cbfc6] py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div
            ref={imageRef}
            className={`flex-1 transition-all duration-1000 ease-out ${
              imageVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <div className="relative" style={{ backgroundImage: 'url(/images/Workshop-logo-backround.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <Image
                src="/images/workshop two.webp"
                alt="Students at The Workshop School working in a workshop environment"
                width={600}
                height={500}
                className="w-full h-auto object-cover rounded-sm shadow-lg"
              />
              {/* Logo overlay */}
              <div className="absolute top-4 left-4 bg-white/90 p-2 rounded">
                <div className="text-[#2d7a8c] font-bold">
                  <div className="text-xs">THE</div>
                  <div className="text-2xl tracking-tight">WS</div>
                  <div className="text-[8px] tracking-wide border-t border-[#2d7a8c] pt-1">
                    THE WORKSHOP SCHOOL
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className={`flex-1 transition-all duration-1000 delay-200 ease-out ${
              contentVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-16"
            }`}
          >
            <h2 className="text-[#2d7a8c] text-4xl md:text-5xl font-bold mb-2">
              The Workshop School
            </h2>
            <h3 className="text-[#2d7a8c] text-2xl md:text-3xl italic mb-6">
              Our Flagship Program
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Workshop Learning partnered with the School District of
              Philadelphia to launch this project-based high school centered on
              teaching 9-12 grade students the skills they need to succeed in
              post-secondary life.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Students at the Workshop complete a wide range of hands-on
              projects, from design/build work to social activism. By eleventh
              grade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
