import { useState } from "react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { readContent } from "../lib/content";

export async function getServerSideProps() {
  const content = await readContent();
  return { props: { content } };
}

export default function Gallery({ content }) {
  const { gallery, pageCopy } = content;
  const [active, setActive] = useState(null);

  return (
    <Layout title="Gallery">
      <section className="page-hero">
        <p className="eyebrow">Gallery</p>
        <h1>{pageCopy.gallery.title}</h1>
        <p>{pageCopy.gallery.subtitle}</p>
      </section>

      <Reveal>
        <section className="section">
          <div className="grid grid--gallery">
            {gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-tile"
                onClick={() => setActive(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="gallery-tile__overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <Lightbox item={active} onClose={() => setActive(null)} />
    </Layout>
  );
}
