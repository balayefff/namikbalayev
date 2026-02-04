import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/data";

export default function MenuPage() {
  const { menuCategories, menuItems } = readContent();

  return (
    <div>
      <Header />
      <section className="section">
        <div className="container">
          <Reveal>
            <h1 className="section-title">Menu</h1>
            <p className="section-subtitle">A calm progression of drinks, plates, and desserts.</p>
          </Reveal>
          {menuCategories.map((category) => (
            <div key={category.id} style={{ marginTop: "48px" }}>
              <Reveal>
                <h2>{category.name}</h2>
                <p className="section-subtitle">{category.description}</p>
              </Reveal>
              <div className="grid menu-grid" style={{ marginTop: "24px" }}>
                {menuItems
                  .filter((item) => item.categoryId === category.id)
                  .map((item) => (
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
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
