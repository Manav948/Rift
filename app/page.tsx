import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import Comparison from "@/components/comparison/Comparison";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <Hero />
      <Comparison />
    </main>
  );
}
