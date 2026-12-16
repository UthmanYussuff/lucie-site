import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Life from "@/components/Life";
import Screens from "@/components/Screens";
import Trust from "@/components/Trust";
import Faq from "@/components/Faq";
import Voices from "@/components/Voices";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Features />
        <Life />
        <Screens />
        <Trust />
        <Faq />
        <Voices />
      </main>
      <SiteFooter />
    </>
  );
}
