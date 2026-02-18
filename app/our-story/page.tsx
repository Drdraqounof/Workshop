"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function OurStoryPage() {
  const { ref: introRef, isVisible: introVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: backgroundRef, isVisible: backgroundVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: evxRef, isVisible: evxVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: workshopRef, isVisible: workshopVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#2d7a8c] py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
            Workshop Learning and the Workshop School
          </h1>
          <h2 className="text-[#8cbfc6] text-3xl md:text-4xl font-bold">
            Our Story
          </h2>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 px-4">
        <div
          ref={introRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            introVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Workshop Learning is the nonprofit partner used to develop, launch and support the Workshop School.
            Since the founding of the high school, Workshop Learning has grown to expand the impact of our work.
            This document explains the organization&apos;s background, core functions and relationship to the School
            District of Philadelphia. (Workshop Learning was originally incorporated as Project Based Learning Inc.)
          </p>
        </div>
      </section>

      {/* Background Section */}
      <section className="bg-[#f5f5f5] py-16 px-4">
        <div
          ref={backgroundRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            backgroundVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-[#2d7a8c] text-3xl md:text-4xl font-bold mb-8">
            Background
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            The idea for the Workshop School grew out of work that Michael Clapper, Simon Hauger, and Matt
            Riggan were doing at West Philadelphia High School. (Simon and Michael were teachers, and Matt was
            running youth development and community school programs while working on his Ph.D.) The fourth
            co-founder, Aiden Downey, worked closely with Simon on the EVX project, had known Michael from pre-service
            teacher training, and was in grad school with Matt.
          </p>
        </div>
      </section>

      {/* EVX Team Section */}
      <section className="py-16 px-4">
        <div
          ref={evxRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            evxVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-[#2d7a8c] text-3xl md:text-4xl font-bold mb-8">
            The EVX Team and Project Based Learning Inc. (PBLI)
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Simon started the after school EVX car program in 1999. He wrote his first grant in 2002 to fund a
            summer EVX program and after the school district kept a huge amount of the grant and encumbered
            the rest, he and his wife decided to start a non-profit. The primary purpose of the non-profit was to
            support the innovative work he was doing in the afterschool program.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            In 2009, Michael, Simon and Matt decided to grow the non-profit, obtain Federal 501c3 status, and use it to launch a school.
            (You can learn more about the EVX team from some of the media archives and how it is connected to the
            formation of the school in this{" "}
            <Link href="#" className="text-[#2d7a8c] underline hover:text-[#256670]">
              TEDx talk
            </Link>
            .)
          </p>
        </div>
      </section>

      {/* Sustainability Workshop Section */}
      <section className="bg-[#8cbfc6] py-16 px-4">
        <div
          ref={workshopRef}
          className={`container mx-auto max-w-4xl transition-all duration-1000 ease-out ${
            workshopVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-[#2d7a8c] text-3xl md:text-4xl font-bold mb-8">
            The Sustainability Workshop and Project Based Learning
          </h2>
          <div className="text-gray-800 text-lg leading-relaxed space-y-6">
            <p>
              In 2009, there was no mechanism to start public schools in Philadelphia. Then-superintendent Arlene
              Ackerman had imposed a moratorium on all new school start ups. The team spent the next two years
              planning and raising money to run a pilot program in partnership with the School District of Philadelphia to demonstrate what
              the Workshop School could look like. The hope was that if decision makers and funders could actually
              see the concept in practice, they would be compelled to partner with them on creating a new high
              school.
            </p>
            <p>
              In 2011, they launched the Sustainability Workshop, an alternative senior year program based at the
              Philadelphia Navy Yard. Michael, Simon and Matt ran the program, which gave them an opportunity to
              develop the school model while demonstrating its effectiveness. The first cohort of 30 seniors from
              various comprehensive high schools participated in 2011-2012. The second cohort participated in
              2012-13.
            </p>
            <p>
              The plan worked out. In 2012, the program hosted visits from newly appointed superintendent William
              Hite, School Reform Commission Chair Pedro Ramos, and PFT President Jerry Jordan among other
              leaders. A consensus emerged that the program should be expanded into its own school. (To learn
              more, check out Simon and Clapper&apos;s{" "}
              <Link href="#" className="text-[#2d7a8c] underline hover:text-[#256670]">
                Radio Times interview
              </Link>
              .)
            </p>
            <p>
              In 2021, Ayanna Walker took over as principal of the Workshop School. Simon and Matt continue their
              work to support the school and grow the impact of the non-profit.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
