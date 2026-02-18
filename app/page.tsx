import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MissionSection } from "@/components/mission-section"
import { WorkshopSchoolSection } from "@/components/workshop-school-section"
import { WorkshopUSection } from "@/components/workshop-u-section"
import { LearningWorkshopSection } from "@/components/learning-workshop-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <MissionSection />
      <WorkshopSchoolSection />
      <WorkshopUSection />
      <LearningWorkshopSection />
      <Footer />
    </main>
  )
}
