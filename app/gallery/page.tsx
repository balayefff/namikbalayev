import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import GalleryGrid from "@/components/GalleryGrid";
import { readContent } from "@/lib/data";

export default function GalleryPage() {
  const { gallery } = readContent();

  return (
    <div>
      <Header />
      <section className="section">
        <div className="container">
          <Reveal>
            <h1 className="section-title">Gallery</h1>
            <p className="section-subtitle">A curated look at the mood, space, and plates.</p>
          </Reveal>
          <GalleryGrid items={gallery} />
        </div>
      </section>
      <Footer />
    </div>
  );
}
