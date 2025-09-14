
import Accordion from "@/components/Accordion";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Scroll from "@/components/Scroll";
import Testimonials from "@/components/Testimonials";


export default function Home() {
  return (
    <div className="min-h-screen  bg-black text-white px-4">
      <Hero />
      <Accordion />
      <Features />
      <Scroll />
      <Testimonials />
      <Pricing />
      <Faq />
  <Contact />
      <Footer />
    </div>
  );
}
