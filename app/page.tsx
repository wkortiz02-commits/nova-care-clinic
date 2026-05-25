import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specialties from "@/components/Specialties";
import About from "@/components/About";
import DigitalExperience from "@/components/DigitalExperience";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Specialties />
      <About />
      <DigitalExperience />
      <Testimonials />
      <BookingForm />
      <Footer />
      <ChatBot />
    </main>
  );
}
