import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { readContent } from "../lib/content";

export async function getServerSideProps() {
  const content = await readContent();
  return { props: { content } };
}

export default function Location({ content }) {
  const { restaurant, pageCopy } = content;
  return (
    <Layout title="Location">
      <section className="page-hero">
        <p className="eyebrow">Location</p>
        <h1>{pageCopy.location.title}</h1>
        <p>{pageCopy.location.subtitle}</p>
      </section>

      <Reveal>
        <section className="section section--split">
          <div className="panel">
            <h3>Address</h3>
            <p>{restaurant.address}</p>
            <h3>Hours</h3>
            <p>{restaurant.hours}</p>
            <h3>Contact</h3>
            <p>{restaurant.phone}</p>
            <p>{restaurant.email}</p>
          </div>
          <div className="map">
            <iframe
              title="Map"
              src={restaurant.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </Reveal>
    </Layout>
  );
}
