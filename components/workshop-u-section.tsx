"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function WorkshopUSection() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <section id="workshop-u" className="bg-white py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-start gap-12">
          {/* Content */}
          <div
            ref={contentRef}
            className={`flex-1 transition-all duration-1000 ease-out ${
              contentVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <h2 className="text-[#2d7a8c] text-4xl md:text-5xl font-bold mb-2">
              Workshop U
            </h2>
            <h3 className="text-[#2d7a8c] text-2xl md:text-3xl italic mb-6">
              Our Latest Venture
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Workshop U is a one-year program for emerging adults (18-24) who
              are figuring out their next steps in life. Over the course of the
              year, they develop a vision for the next stage of their life,
              build and demonstrate the skills they need to make that vision a
              reality, and then put it into practice through a paid internship.
              Along the way, students can earn up to 15 college credits and
              receive personalized leadership coaching. Upon graduation,
              Workshop U graduates either matriculate into a two- of for year
              college, enroll in a career specific job training program, or
              secure gainful employment in a field of their choosing.
            </p>
            <Link
              href="/workshop-u"
              className="inline-block bg-[#2d7a8c] text-white px-8 py-3 rounded-full font-medium hover:bg-[#256670] transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className={`flex-1 transition-all duration-1000 delay-200 ease-out ${
              imageVisible
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 translate-x-16 scale-95"
            }`}
          >
            <Image
              src="/images/Workshop U.png"
              alt="Workshop U classroom with students engaged in learning"
              width={600}
              height={400}
              className="w-full h-auto object-cover rounded-sm shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
