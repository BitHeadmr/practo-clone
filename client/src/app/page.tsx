import DoctorSection from "@/components/DoctorSection";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServiceSection";
import SpecialitiesSection from "@/components/SpecialitiesSection";
import TestinonialSection from "@/components/TestinonialSection";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <HeroSection/>
      <ServicesSection/>
      <SpecialitiesSection/>
      <DoctorSection/>
      <TestinonialSection/>
    </main>
  );
}
