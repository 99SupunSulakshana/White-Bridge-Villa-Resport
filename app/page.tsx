import { BookingProvider } from "@/components/BookingContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Suites from "@/components/Suites";
import Amenities from "@/components/Amenities";
import Experiences from "@/components/Experiences";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <Story />
        <Suites />
        <Amenities />
        <Experiences />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </BookingProvider>
  );
}
