import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Categories from "@/components/Categories";
import FeaturedWorkers from "@/components/FeaturedWorkers";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedWorkers />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
