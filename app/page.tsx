import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Stats from "@/sections/Stats";
import Work from "@/sections/Work";
import Courses from "@/sections/Courses";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Work />
      <Courses />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
