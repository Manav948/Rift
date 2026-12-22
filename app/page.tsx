import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import Comparison from "@/components/comparison/Comparison";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/how-it-works/HowItWorks";
import RuntimeShader from "@/components/runtime-shader/RuntimeShader";
import Privacy from "@/components/privacy/Privacy";
import Community from "@/components/community/Community";
import Install from "@/components/install/Install";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <Hero />
      <Comparison />
      <Features />
      <HowItWorks />
      <RuntimeShader />
      <Privacy />
      <Community />
      <Install />
    </main>
  );
}
