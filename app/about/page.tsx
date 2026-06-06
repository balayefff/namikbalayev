import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/data";

export default function AboutPage() {
  const { info } = readContent();

  return (
    <div>
      <Header />
      <section className="section">
        <div className="container">
          <Reveal>
            <h1 className="section-title">Our story</h1>
            <p className="section-subtitle">{info.about}</p>
          </Reveal>
          <div className="grid" style={{ marginTop: "40px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            <Reveal>
              <div className="card">
                <h3>Philosophy</h3>
                <p>{info.philosophy}</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card">
                <h3>Hospitality</h3>
                <p>
                  We believe in calm rituals, thoughtful pacing, and service that feels intuitive. Every touchpoint is designed to
                  let you slow down.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card">
                <h3>Craft</h3>
                <p>
                  From slow-braised proteins to hand-finished desserts, our kitchen balances classic technique with a modern
                  sensibility.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
