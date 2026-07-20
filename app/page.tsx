import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import TrustedBy from "@/components/landing/Trustedby";
import Features from "@/components/landing/Features";
import Demo from "@/components/landing/Demo";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <Demo />
    </main>
  );
}