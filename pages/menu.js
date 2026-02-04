import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { readContent } from "../lib/content";

export async function getServerSideProps() {
  const content = await readContent();
  return { props: { content } };
}

export default function Menu({ content }) {
  const { menuCategories, menuItems, pageCopy } = content;
  return (
    <Layout title="Menu">
      <section className="page-hero">
        <p className="eyebrow">Menu</p>
        <h1>{pageCopy.menu.title}</h1>
        <p>{pageCopy.menu.subtitle}</p>
      </section>

      {menuCategories.map((category) => (
        <Reveal key={category.id}>
          <section className="section">
            <div className="section__header">
              <div>
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>
            </div>
            <div className="grid grid--cards">
              {menuItems
                .filter((item) => item.categoryId === category.id)
                .map((item) => (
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
      ))}
    </Layout>
  );
}
