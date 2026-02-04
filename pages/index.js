import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { readContent } from "../lib/content";
import Link from "next/link";

export async function getServerSideProps() {
  const content = await readContent();
  return { props: { content } };
}

export default function Home({ content }) {
  const { restaurant, menuItems, gallery, pageCopy, cta } = content;
  return (
    <Layout>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">{pageCopy.home.eyebrow}</p>
          <h1>{restaurant.name}</h1>
          <p className="hero__tagline">{restaurant.tagline}</p>
          <div className="hero__actions">
            <Link href="/menu" className="button">
              View Menu
            </Link>
            <Link href="/location" className="button button--ghost">
              Visit Us
            </Link>
          </div>
        </div>
        <div className="hero__card">
          <h3>{pageCopy.home.atmosphereTitle}</h3>
          <p>{pageCopy.home.atmosphereText}</p>
          <div className="hero__stat">
            <span>Hours</span>
            <strong>{restaurant.hours}</strong>
          </div>
          <div className="hero__stat">
            <span>Location</span>
            <strong>{restaurant.address}</strong>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="section section--split">
          <div>
            <p className="eyebrow">About</p>
            <h2>{pageCopy.home.aboutTitle}</h2>
            <p>{restaurant.about}</p>
            <Link href="/about" className="text-link">
              Learn our story
            </Link>
          </div>
          <div className="panel">
            <h3>Signature approach</h3>
            <p>{restaurant.philosophy}</p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="section__header">
            <div>
              <p className="eyebrow">Featured Menu</p>
              <h2>{pageCopy.home.menuTitle}</h2>
            </div>
            <Link href="/menu" className="text-link">
              Explore full menu
            </Link>
          </div>
          <div className="grid grid--cards">
            {menuItems.slice(0, 3).map((item) => (
              <article key={item.id} className="card">
                <img src={item.image} alt={item.name} />
                <div className="card__body">
                  <div className="card__title">
                    <h3>{item.name}</h3>
                    <span>{item.price}</span>
                  </div>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="section__header">
            <div>
              <p className="eyebrow">Gallery</p>
              <h2>{pageCopy.home.galleryTitle}</h2>
            </div>
            <Link href="/gallery" className="text-link">
              View gallery
            </Link>
          </div>
          <div className="grid grid--gallery">
            {gallery.slice(0, 3).map((item) => (
              <div key={item.id} className="gallery-tile">
                <img src={item.image} alt={item.title} />
                <div className="gallery-tile__overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section section--cta">
          <div>
            <p className="eyebrow">{pageCopy.home.ctaEyebrow}</p>
            <h2>{cta.title}</h2>
            <p>{cta.subtitle}</p>
          </div>
          <div className="cta__actions">
            <Link href="/menu" className="button">
              View Menu
            </Link>
            <Link href="/location" className="button button--ghost">
              Visit Us
            </Link>
          </div>
        </section>
      </Reveal>
    </Layout>
  );
}
