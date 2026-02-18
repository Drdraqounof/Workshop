"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function DonatePage() {
  const { ref: schoolRef, isVisible: schoolVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: workshopURef, isVisible: workshopUVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Workshop School - Hero Section with Donation Tiers */}
      <section className="bg-[#d2e9b7] py-20 px-4">
        <div
          ref={schoolRef}
          className={`container mx-auto max-w-7xl transition-all duration-1000 ease-out ${
            schoolVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side: Title and Donation Tiers */}
            <div>
              <h2 className="text-[#2d7a8c] text-5xl md:text-6xl font-bold mb-12 font-serif">
                WS<br />
                <span className="text-2xl font-sans tracking-widest">THE WORKSHOP SCHOOL</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-[#2d7a8c] mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg">A donation of <strong>$30</strong> covers a student&apos;s field trip expenses for the year.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-[#2d7a8c] mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg"><strong>$50</strong> covers a student&apos;s technology expenses for the entire year.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-[#2d7a8c] mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg"><strong>$150</strong> pays for all of a student&apos;s project supplies for the year.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-[#2d7a8c] mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg"><strong>$2,000</strong> covers all program expenses for a student for a full year, including staffing support for internships, dual enrollment, the maker space, summer employment and much more!</p>
                </div>
              </div>
            </div>

            {/* Right side: Image */}
            <div className="relative w-full h-[550px]">
              <Image
                src="/images/donate page 1.png"
                alt="Workshop School students working together"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshop U Donation Tiers */}
      <section className="bg-[#d2e9b7] py-20 px-4">
        <div
          ref={workshopURef}
          className={`container mx-auto max-w-7xl transition-all duration-1000 ease-out ${
            workshopUVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side: Image */}
            <div className="relative w-full h-[550px]">
              <Image
                src="/images/donate page 2.png"
                alt="Workshop U student"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Right side: Title and Donation Tiers */}
            <div>
              <h2 className="text-black text-5xl md:text-6xl font-bold mb-12 font-serif">
                WU<br />
                <span className="text-2xl font-sans tracking-widest">WORKSHOP U</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-black mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-800 text-lg">A donation of <strong>$100</strong> covers books and supply expenses for a Workshop U student for a year.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-black mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-800 text-lg">A donation of <strong>$250</strong> covers the coaching expenses for a Workshop U student for the year.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-black mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-800 text-lg">A donation of <strong>$1,000</strong> covers half of the internship stipend for a Workshop U student for the spring term, and helps us recruit new employer partners.</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-black mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-800 text-lg">A donation of <strong>$11,000</strong> covers all tuition and expenses for a Workshop U student for a full year.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#2d7a8c] py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-white text-3xl font-bold mb-6">Ready to make a difference?</h3>
          <Link
            href="/checkout"
            className="inline-block bg-[#d2e9b7] text-[#2d7a8c] px-12 py-4 rounded-lg text-xl font-bold hover:bg-white transition-colors shadow-lg"
          >
            Donate Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
