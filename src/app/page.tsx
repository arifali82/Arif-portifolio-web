import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WorkSection from "@/components/WorkSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import BackToTop from "@/components/BackToTop";
import CursorGlow from "@/components/CursorGlow";
import ParticleCanvas from "@/components/ParticleCanvas";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <ParticleCanvas />
      <CursorGlow />
      <div className="noise" />
      <Navbar />
      <Hero />
      <Marquee />
      <WorkSection />
      <EducationSection />
      <ContactSection />
      <Footer />
      <BackToTop />
      <Chatbot />
    </SmoothScrollProvider>
  );
}