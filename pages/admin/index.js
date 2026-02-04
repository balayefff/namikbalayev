import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

const emptyMenuItem = {
  id: "",
  categoryId: "",
  name: "",
  description: "",
  price: "",
  image: ""
};

const emptyGalleryItem = {
  id: "",
  title: "",
  description: "",
  image: ""
};

export default function AdminDashboard() {
  const [content, setContent] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(localStorage.getItem("adminToken") || "");
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/content");
        const data = await response.json();
        setContent(data);
      } catch (err) {
        setError("Unable to load content.");
      }
    };
    load();
  }, []);

  const updateRestaurant = (field, value) => {
    setContent((prev) => ({
      ...prev,
      restaurant: { ...prev.restaurant, [field]: value }
    }));
  };

  const updateCategory = (index, field, value) => {
    const next = [...content.menuCategories];
    next[index] = { ...next[index], [field]: value };
    setContent((prev) => ({ ...prev, menuCategories: next }));
  };

  const updateMenuItem = (index, field, value) => {
    const next = [...content.menuItems];
    next[index] = { ...next[index], [field]: value };
    setContent((prev) => ({ ...prev, menuItems: next }));
  };

  const updateGalleryItem = (index, field, value) => {
    const next = [...content.gallery];
    next[index] = { ...next[index], [field]: value };
    setContent((prev) => ({ ...prev, gallery: next }));
  };

  const updatePageCopy = (section, field, value) => {
    setContent((prev) => ({
      ...prev,
      pageCopy: {
        ...prev.pageCopy,
        [section]: {
          ...prev.pageCopy[section],
          [field]: value
        }
      }
    }));
  };

  const updateAboutSection = (index, field, value) => {
    const next = [...content.aboutSections];
    next[index] = { ...next[index], [field]: value };
    setContent((prev) => ({ ...prev, aboutSections: next }));
  };

  const updateCta = (field, value) => {
    setContent((prev) => ({ ...prev, cta: { ...prev.cta, [field]: value } }));
  };

  const handleImageUpload = (index, file, type) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (type === "menu") {
        updateMenuItem(index, "image", reader.result);
      } else {
        updateGalleryItem(index, "image", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addCategory = () => {
    setContent((prev) => ({
      ...prev,
      menuCategories: [
        ...prev.menuCategories,
        { id: `cat-${Date.now()}`, name: "", description: "" }
      ]
    }));
  };

  const addMenuItem = () => {
    setContent((prev) => ({
      ...prev,
      menuItems: [
        ...prev.menuItems,
        { ...emptyMenuItem, id: `item-${Date.now()}` }
      ]
    }));
  };

  const addGalleryItem = () => {
    setContent((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        { ...emptyGalleryItem, id: `gallery-${Date.now()}` }
      ]
    }));
  };

  const addAboutSection = () => {
    setContent((prev) => ({
      ...prev,
      aboutSections: [
        ...prev.aboutSections,
        { id: `about-${Date.now()}`, title: \"\", text: \"\" }
      ]
    }));
  };

  const deleteItem = (type, index) => {
    setContent((prev) => {
      const next = { ...prev };
      next[type] = next[type].filter((_, idx) => idx !== index);
      return next;
    });
  };

  const saveChanges = async () => {
    setStatus("");
    setError("");
    try {
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(content)
      });
      if (!response.ok) {
        throw new Error("Save failed");
      }
      setStatus("Saved successfully.");
    } catch (err) {
      setError("Unable to save changes.");
    }
  };

  if (!content) {
    return (
      <Layout title="Admin">
        <section className="section">Loading...</section>
      </Layout>
    );
  }

  return (
    <Layout title="Admin Dashboard">
      <section className="page-hero">
        <p className="eyebrow">Admin Dashboard</p>
        <h1>Content control</h1>
        <p>Update restaurant details, menu items, and gallery images.</p>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Restaurant info</h2>
        </div>
        <div className="grid grid--form">
          {Object.entries(content.restaurant).map(([key, value]) => (
            <label className="label" key={key}>
              {key}
              <textarea
                value={value}
                onChange={(event) => updateRestaurant(key, event.target.value)}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Page copy</h2>
        </div>
        <div className="stack">
          {Object.entries(content.pageCopy).map(([section, fields]) => (
            <div key={section} className="panel">
              <h3>{section}</h3>
              <div className="grid grid--form">
                {Object.entries(fields).map(([field, value]) => (
                  <label className="label" key={field}>
                    {field}
                    <textarea
                      value={value}
                      onChange={(event) => updatePageCopy(section, field, event.target.value)}
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>About sections</h2>
          <button type="button" className="button button--ghost" onClick={addAboutSection}>
            Add section
          </button>
        </div>
        <div className="stack">
          {content.aboutSections.map((section, index) => (
            <div key={section.id} className="panel">
              <div className="panel__header">
                <h3>About section</h3>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => deleteItem("aboutSections", index)}
                >
                  Delete
                </button>
              </div>
              <div className="grid grid--form">
                <label className="label">
                  Title
                  <input
                    value={section.title}
                    onChange={(event) => updateAboutSection(index, "title", event.target.value)}
                  />
                </label>
                <label className="label">
                  Text
                  <textarea
                    value={section.text}
                    onChange={(event) => updateAboutSection(index, "text", event.target.value)}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Call to action</h2>
        </div>
        <div className="grid grid--form">
          {Object.entries(content.cta).map(([field, value]) => (
            <label className="label" key={field}>
              {field}
              <textarea
                value={value}
                onChange={(event) => updateCta(field, event.target.value)}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Menu categories</h2>
          <button type="button" className="button button--ghost" onClick={addCategory}>
            Add category
          </button>
        </div>
        <div className="stack">
          {content.menuCategories.map((category, index) => (
            <div key={category.id} className="panel">
              <div className="panel__header">
                <h3>Category</h3>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => deleteItem("menuCategories", index)}
                >
                  Delete
                </button>
              </div>
              <div className="grid grid--form">
                <label className="label">
                  ID
                  <input
                    value={category.id}
                    onChange={(event) => updateCategory(index, "id", event.target.value)}
                  />
                </label>
                <label className="label">
                  Name
                  <input
                    value={category.name}
                    onChange={(event) => updateCategory(index, "name", event.target.value)}
                  />
                </label>
                <label className="label">
                  Description
                  <textarea
                    value={category.description}
                    onChange={(event) => updateCategory(index, "description", event.target.value)}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Menu items</h2>
          <button type="button" className="button button--ghost" onClick={addMenuItem}>
            Add menu item
          </button>
        </div>
        <div className="stack">
          {content.menuItems.map((item, index) => (
            <div key={item.id} className="panel">
              <div className="panel__header">
                <h3>Menu item</h3>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => deleteItem("menuItems", index)}
                >
                  Delete
                </button>
              </div>
              <div className="grid grid--form">
                <label className="label">
                  Name
                  <input
                    value={item.name}
                    onChange={(event) => updateMenuItem(index, "name", event.target.value)}
                  />
                </label>
                <label className="label">
                  Category ID
                  <input
                    value={item.categoryId}
                    onChange={(event) => updateMenuItem(index, "categoryId", event.target.value)}
                  />
                </label>
                <label className="label">
                  Price
                  <input
                    value={item.price}
                    onChange={(event) => updateMenuItem(index, "price", event.target.value)}
                  />
                </label>
                <label className="label">
                  Description
                  <textarea
                    value={item.description}
                    onChange={(event) => updateMenuItem(index, "description", event.target.value)}
                  />
                </label>
                <label className="label">
                  Image URL
                  <input
                    value={item.image}
                    onChange={(event) => updateMenuItem(index, "image", event.target.value)}
                  />
                </label>
                <label className="label">
                  Upload image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleImageUpload(index, event.target.files[0], "menu")}
                  />
                </label>
              </div>
              {item.image && <img className="preview" src={item.image} alt={item.name} />}
            </div>
          ))}
        </div>
      </section>

      <section className="section admin">
        <div className="admin__header">
          <h2>Gallery</h2>
          <button type="button" className="button button--ghost" onClick={addGalleryItem}>
            Add gallery image
          </button>
        </div>
        <div className="stack">
          {content.gallery.map((item, index) => (
            <div key={item.id} className="panel">
              <div className="panel__header">
                <h3>Gallery item</h3>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => deleteItem("gallery", index)}
                >
                  Delete
                </button>
              </div>
              <div className="grid grid--form">
                <label className="label">
                  Title
                  <input
                    value={item.title}
                    onChange={(event) => updateGalleryItem(index, "title", event.target.value)}
                  />
                </label>
                <label className="label">
                  Description
                  <textarea
                    value={item.description}
                    onChange={(event) => updateGalleryItem(index, "description", event.target.value)}
                  />
                </label>
                <label className="label">
                  Image URL
                  <input
                    value={item.image}
                    onChange={(event) => updateGalleryItem(index, "image", event.target.value)}
                  />
                </label>
                <label className="label">
                  Upload image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleImageUpload(index, event.target.files[0], "gallery")}
                  />
                </label>
              </div>
              {item.image && <img className="preview" src={item.image} alt={item.title} />}
            </div>
          ))}
        </div>
      </section>

      <section className="section admin">
        <button type="button" className="button" onClick={saveChanges}>
          Save all changes
        </button>
        {status && <p className="form__success">{status}</p>}
        {error && <p className="form__error">{error}</p>}
      </section>
    </Layout>
  );
}
