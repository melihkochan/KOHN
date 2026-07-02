import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Principles from "@/components/sections/principles";
import Philosophy from "@/components/sections/philosophy";
import Products from "@/components/sections/products";
import Footer from "@/components/sections/footer";
import { MotionConfig } from "framer-motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Hero />
        <About />
        <Principles />
        <Philosophy />
        <Products />
        <Footer />
      </main>
    </MotionConfig>
  );
}


