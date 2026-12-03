import Navbar from "@/components/shared/Navbar";
import ScrollMotionRig from "@/components/shared/ScrollMotionRig";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import DayTripRatesSection from "@/components/routes/DayTripRatesSection";
import AirportCityTransfersSection from "@/components/routes/AirportCityTransfersSection";
import WhyTravelWithUsSection from "@/components/trust/WhyTravelWithUsSection";
import DriverFleetSection from "@/components/driver/DriverFleetSection";
import FleetMatcherSection from "@/components/fleet/FleetMatcherSection";
import ThreeStepBookingSection from "@/components/booking/ThreeStepBookingSection";
import AboutVerifiableCrewSection from "@/components/about/AboutVerifiableCrewSection";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <>
      <ScrollMotionRig />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <DayTripRatesSection />
        <AirportCityTransfersSection />
        <WhyTravelWithUsSection />
        <DriverFleetSection />
        <FleetMatcherSection />
        <ThreeStepBookingSection />
        <AboutVerifiableCrewSection />
      </main>
      <Footer />
    </>
  );
}