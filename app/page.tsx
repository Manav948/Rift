import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import Comparison from "@/components/comparison/Comparison";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/how-it-works/HowItWorks";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <Hero />
      <Comparison />
      <Features />
      <HowItWorks />
    </main>
  );
}
