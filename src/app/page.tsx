import { SiteHeader } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { TutorGuide } from "@/components/sections/tutor-guide";
import { WhyAcademy } from "@/components/sections/why-academy";
import { DiscoverPaths } from "@/components/sections/discover-paths";
import { ModulesBento } from "@/components/sections/modules-bento";
import { AdmissionProcess } from "@/components/sections/admission-process";
import { StudentVoices } from "@/components/sections/student-voices";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/sections/footer";
import { CoursesLd, FaqLd } from "@/components/seo/structured-data";

export default function Home() {
  return (
    <>
      <CoursesLd />
      <FaqLd />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <DiscoverPaths />
        <ModulesBento />
        <TutorGuide />
        <WhyAcademy />
        <AdmissionProcess />
        <StudentVoices />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
