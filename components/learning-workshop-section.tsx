"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function LearningWorkshopSection() {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <section className="bg-[#8cbfc6] py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div
            ref={imageRef}
            className={`flex-1 transition-all duration-1000 ease-out ${
              imageVisible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-12 scale-95"
            }`}
          >
            <Image
              src="/images/workshop one.webp"
              alt="Two educators collaborating at a whiteboard"
              width={500}
              height={400}
              className="w-full h-auto object-cover grayscale rounded-sm shadow-lg"
            />
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className={`flex-1 transition-all duration-1000 delay-300 ease-out ${
              contentVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <h2 className="text-[#2d7a8c] text-4xl md:text-5xl font-bold mb-2 underline decoration-2 underline-offset-4">
              Learning @ Workshop
            </h2>
            <h3 className="text-gray-900 text-2xl md:text-3xl font-bold mb-6">
              Meet with Us!
            </h3>
            <p className="text-gray-800 text-lg leading-relaxed mb-8">
              We realize changing education is not an overnight effort, nor is
              it something we can do alone. That&apos;s why our team is open and
              excited to meet other educators looking to make a change. Whether
              you&apos;re interested in learning how we do things or if
              you&apos;d like to explore collaborations, please reach out!
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#2d7a8c] text-white px-8 py-3 rounded-full font-medium hover:bg-[#256670] transition-colors"
            >
              Contact Us!
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
