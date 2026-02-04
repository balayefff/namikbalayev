import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/data";

export default function LocationPage() {
  const { info } = readContent();

  return (
    <div>
      <Header />
      <section className="section">
        <div className="container">
          <Reveal>
            <h1 className="section-title">Location</h1>
            <p className="section-subtitle">Visit us for a calm, modern dining experience.</p>
          </Reveal>
          <div className="grid" style={{ marginTop: "32px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            <Reveal>
              <div className="card">
                <h3>Address</h3>
                <p>{info.address}</p>
                <h3 style={{ marginTop: "16px" }}>Hours</h3>
                <p>{info.hours}</p>
                <h3 style={{ marginTop: "16px" }}>Contact</h3>
                <p>{info.contact}</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                <iframe
                  title="Atelier Ember map"
                  src={info.mapEmbedUrl}
                  width="100%"
                  height="420"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
