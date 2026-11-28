import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Ventures from "@/components/Ventures";
import CredentialsSection from "@/components/CredentialsSection";
import ContactFooter from "@/components/ContactFooter";
import CursorGlow from "@/components/CursorGlow";
import AmbientBackground from "@/components/AmbientBackground";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <Navbar />

      <main id="main-content" className="relative z-10 w-full overflow-x-hidden">
        <Hero />
        <Skills />
        <Ventures />
        <CredentialsSection />
        <ContactFooter />
      </main>
    </>
  );
}
