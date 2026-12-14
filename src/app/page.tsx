import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Services } from "@/components/Services";
import { AboutDoctor } from "@/components/AboutDoctor";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { AppointmentForm } from "@/components/AppointmentForm";
import { LocationHours } from "@/components/LocationHours";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <TrustStrip />
        <Services />
        <AboutDoctor />
        <WhyChooseUs />
        <HowItWorks />
        <Testimonials />
        <FaqSection />
        <AppointmentForm />
        <LocationHours />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
