import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ParallaxHero from "@/components/ParallaxHero";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/data";

export default function HomePage() {
  const { info, menuItems, gallery } = readContent();
  const featured = menuItems.filter((item) => item.featured).slice(0, 3);

  return (
    <div>
      <Header />
      <ParallaxHero image="/images/hero.svg">
        <Reveal>
          <span className="badge">Modern Local Restaurant</span>
          <h1 className="hero-title">{info.name}</h1>
          <p>{info.tagline}</p>
          <p style={{ maxWidth: "520px", marginTop: "16px" }}>{info.about}</p>
          <div className="hero-actions">
            <Link className="button" href="/menu">
              View Menu
            </Link>
            <Link className="button button-outline" href="/location">
              Visit Us
            </Link>
          </div>
        </Reveal>
      </ParallaxHero>

      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <Reveal>
            <h2 className="section-title">About the restaurant</h2>
            <p className="section-subtitle">{info.about}</p>
          </Reveal>
          <Reveal>
            <div className="card">
              <h3>Atmosphere</h3>
              <p>{info.philosophy}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container">
          <Reveal>
            <h2 className="section-title">Featured menu</h2>
            <p className="section-subtitle">A curated selection of our signature plates and drinks.</p>
          </Reveal>
          <div className="grid menu-grid" style={{ marginTop: "32px" }}>
            {featured.map((item) => (
              <Reveal key={item.id}>
                <div className="card">
                  <img src={item.image} alt={item.name} style={{ borderRadius: "16px", marginBottom: "16px" }} />
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>{item.price}</strong>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "32px" }}>
            <Link className="button" href="/menu">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">Gallery preview</h2>
            <p className="section-subtitle">A quiet glimpse into our space and signature dishes.</p>
          </Reveal>
          <div className="grid gallery-grid" style={{ marginTop: "32px" }}>
            {gallery.slice(0, 3).map((item) => (
              <Reveal key={item.id}>
                <div className="card">
                  <img src={item.image} alt={item.title} style={{ borderRadius: "16px", marginBottom: "16px" }} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--gray-blue)", color: "var(--white)" }}>
        <div className="container" style={{ display: "grid", gap: "16px" }}>
          <Reveal>
            <h2 className="section-title">Ready to visit?</h2>
            <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)" }}>
              Reserve a table or discover our full menu.
            </p>
          </Reveal>
          <Reveal>
            <div className="hero-actions">
              <Link className="button" href="/menu">
                View Menu
              </Link>
              <Link className="button button-outline" href="/location" style={{ color: "var(--white)", borderColor: "rgba(255,255,255,0.4)" }}>
                Visit Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
