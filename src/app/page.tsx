import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Preview from "@/components/Preview";
import Shop from "@/components/Shop";
import Testimonials from "@/components/Testimonials";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Shop />
      <Preview />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
