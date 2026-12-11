import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/hero/Hero";
import { BrandStory } from "@/components/sections/BrandStory";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { SignatureExperience } from "@/components/sections/SignatureExperience";
import { StyleInspiration } from "@/components/sections/StyleInspiration";
import { InstagramGallery } from "@/components/sections/InstagramGallery";

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <BrandStory />
        <FeaturedCollection />
        <SignatureExperience />
        <StyleInspiration />
        <InstagramGallery />
      </main>
      <Footer />
    </>
  );
}
