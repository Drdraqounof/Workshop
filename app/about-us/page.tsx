"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function AboutUsPage() {
  const { ref: mattRef, isVisible: mattVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: simonRef, isVisible: simonVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#2d7a8c] py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold">
            About Us
          </h1>
        </div>
      </section>

      {/* Dr. Matthew Riggan Section */}
      <section className="py-16 px-4">
        <div
          ref={mattRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            mattVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2 className="text-[#2d7a8c] text-2xl md:text-3xl font-bold mb-6">
                Dr. Matthew Riggan
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Dr. Matthew Riggan is a Co-Founder of the Workshop School, a project-based high school within the
                School District of Philadelphia. As Executive Director of the school&apos;s nonprofit arm, Matt directs research
                and development, designs and develops systems to support the school&apos;s instructional model, and
                advocates locally and nationally for schools bringing project-based learning and authentic
                assessment to high-need communities. Matt is also a co-founder of the Philadelphia Learning
                Collaborative, which seeks to create or improve the conditions for student-centered, deeper learning to
                thrive in district, charter and independent schools throughout the Philadelphia region. Prior to
                launching the Workshop, Matt was a Senior Researcher at the Consortium for Policy Research in
                Education at the University of Pennsylvania. He remains at Penn as an Adjunct Assistant Professor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simon Hauger Section */}
      <section className="bg-[#f5f5f5] py-16 px-4">
        <div
          ref={simonRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            simonVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2 className="text-[#2d7a8c] text-2xl md:text-3xl font-bold mb-6">
                Simon Hauger
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Simon Hauger is also a Co-Founder of the Workshop School where he served as principal for 8 years.
                Simon developed a passion for experiential, problem-based learning early in his career. He started the
                West Philly Hybrid X Team where his students designed and built award winning hybrid and electric
                powered vehicles. In 2010 and again 2014, Simon and his students were honored by President Obama at
                the White House. The Workshop School continues to be a powerful example of what students and
                adults are capable of when they are trusted, challenged and equipped to do meaningful work as the
                basis for the learning experience. Simon continues to support the Workshop School as he and Matt take
                this model of education into the postsecondary world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
