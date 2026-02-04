import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { readContent } from "../lib/content";

export async function getServerSideProps() {
  const content = await readContent();
  return { props: { content } };
}

export default function About({ content }) {
  const { restaurant, aboutSections, pageCopy } = content;
  return (
    <Layout title="About">
      <section className="page-hero">
        <p className="eyebrow">About</p>
        <h1>{pageCopy.about.title}</h1>
        <p>{pageCopy.about.subtitle}</p>
      </section>

      <Reveal>
        <section className="section section--split">
          <div>
            <h2>Restaurant story</h2>
            <p>{restaurant.story}</p>
          </div>
          <div className="panel">
            <h3>Philosophy</h3>
            <p>{restaurant.philosophy}</p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section section--split">
          {aboutSections.map((section, index) => (
            <div key={section.id} className={index === 0 ? "panel" : ""}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
            </div>
          ))}
        </section>
      </Reveal>
    </Layout>
  );
}
