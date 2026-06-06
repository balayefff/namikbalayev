"use client";

import { useEffect, useState } from "react";
import type { GalleryItem, MenuCategory, MenuItem, RestaurantContent, RestaurantInfo } from "@/lib/data";

const emptyContent: RestaurantContent = {
  info: {
    name: "",
    tagline: "",
    about: "",
    philosophy: "",
    address: "",
    hours: "",
    contact: "",
    mapEmbedUrl: ""
  },
  menuCategories: [],
  menuItems: [],
  gallery: []
};

const createId = (prefix: string) => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
};

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<RestaurantContent>(emptyContent);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      setAuthenticated(Boolean(data.authenticated));
      setLoading(false);
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    const loadContent = async () => {
      const response = await fetch("/api/content");
      const data = await response.json();
      setContent(data);
    };
    loadContent();
  }, [authenticated]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus(null);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (response.ok) {
      setAuthenticated(true);
      setPassword("");
      return;
    }
    setStatus("Invalid password. Try again.");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setContent(emptyContent);
  };

  const handleSave = async () => {
    setStatus("Saving...");
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content)
    });
    if (response.ok) {
      setStatus("All changes saved.");
    } else {
      setStatus("Save failed. Please try again.");
    }
  };

  const updateInfo = (key: keyof RestaurantInfo, value: string) => {
    setContent((prev) => ({
      ...prev,
      info: { ...prev.info, [key]: value }
    }));
  };

  const updateCategory = (id: string, updates: Partial<MenuCategory>) => {
    setContent((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((category) =>
        category.id === id ? { ...category, ...updates } : category
      )
    }));
  };

  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setContent((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) => (item.id === id ? { ...item, ...updates } : item))
    }));
  };

  const updateGalleryItem = (id: string, updates: Partial<GalleryItem>) => {
    setContent((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item) => (item.id === id ? { ...item, ...updates } : item))
    }));
  };

  if (loading) {
    return <div className="admin-wrapper">Loading...</div>;
  }

  if (!authenticated) {
    return (
      <div className="admin-wrapper">
        <div className="container admin-panel">
          <h1 className="section-title">Admin Login</h1>
          <p className="section-subtitle">Use your admin password to manage content.</p>
          <form className="admin-grid" onSubmit={handleLogin} style={{ marginTop: "24px" }}>
            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <button className="button" type="submit">
              Sign In
            </button>
            {status && <p>{status}</p>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-wrapper">
      <div className="container admin-panel">
        <div className="admin-actions" style={{ justifyContent: "space-between" }}>
          <div>
            <h1 className="section-title">Admin Dashboard</h1>
            <p className="section-subtitle">Edit restaurant content in real time.</p>
          </div>
          <div className="admin-actions">
            <button className="button" type="button" onClick={handleSave}>
              Save Changes
            </button>
            <button className="button button-outline" type="button" onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </div>

        <section style={{ marginTop: "40px" }}>
          <h2>Restaurant info</h2>
          <div className="admin-grid" style={{ marginTop: "16px" }}>
            <div>
              <label>Name</label>
              <input value={content.info.name} onChange={(event) => updateInfo("name", event.target.value)} />
            </div>
            <div>
              <label>Tagline</label>
              <input value={content.info.tagline} onChange={(event) => updateInfo("tagline", event.target.value)} />
            </div>
            <div>
              <label>About</label>
              <textarea value={content.info.about} rows={4} onChange={(event) => updateInfo("about", event.target.value)} />
            </div>
            <div>
              <label>Philosophy</label>
              <textarea
                value={content.info.philosophy}
                rows={4}
                onChange={(event) => updateInfo("philosophy", event.target.value)}
              />
            </div>
            <div>
              <label>Address</label>
              <input value={content.info.address} onChange={(event) => updateInfo("address", event.target.value)} />
            </div>
            <div>
              <label>Hours</label>
              <input value={content.info.hours} onChange={(event) => updateInfo("hours", event.target.value)} />
            </div>
            <div>
              <label>Contact</label>
              <input value={content.info.contact} onChange={(event) => updateInfo("contact", event.target.value)} />
            </div>
            <div>
              <label>Map embed URL</label>
              <input value={content.info.mapEmbedUrl} onChange={(event) => updateInfo("mapEmbedUrl", event.target.value)} />
            </div>
          </div>
        </section>

        <section style={{ marginTop: "40px" }}>
          <div className="admin-actions" style={{ justifyContent: "space-between" }}>
            <h2>Menu categories</h2>
            <button
              className="button button-outline"
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  menuCategories: [
                    ...prev.menuCategories,
                    { id: createId("category"), name: "New Category", description: "" }
                  ]
                }))
              }
            >
              Add Category
            </button>
          </div>
          <div className="grid" style={{ marginTop: "16px" }}>
            {content.menuCategories.map((category) => (
              <div key={category.id} className="card admin-grid">
                <div>
                  <label>Name</label>
                  <input value={category.name} onChange={(event) => updateCategory(category.id, { name: event.target.value })} />
                </div>
                <div>
                  <label>Description</label>
                  <textarea
                    value={category.description}
                    rows={3}
                    onChange={(event) => updateCategory(category.id, { description: event.target.value })}
                  />
                </div>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      menuCategories: prev.menuCategories.filter((item) => item.id !== category.id),
                      menuItems: prev.menuItems.filter((item) => item.categoryId !== category.id)
                    }))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: "40px" }}>
          <div className="admin-actions" style={{ justifyContent: "space-between" }}>
            <h2>Menu items</h2>
            <button
              className="button button-outline"
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  menuItems: [
                    ...prev.menuItems,
                    {
                      id: createId("item"),
                      categoryId: prev.menuCategories[0]?.id || "",
                      name: "New Item",
                      description: "",
                      price: "",
                      image: "",
                      featured: false
                    }
                  ]
                }))
              }
            >
              Add Item
            </button>
          </div>
          <div className="grid" style={{ marginTop: "16px" }}>
            {content.menuItems.map((item) => (
              <div key={item.id} className="card admin-grid">
                <div>
                  <label>Name</label>
                  <input value={item.name} onChange={(event) => updateMenuItem(item.id, { name: event.target.value })} />
                </div>
                <div>
                  <label>Description</label>
                  <textarea
                    value={item.description}
                    rows={3}
                    onChange={(event) => updateMenuItem(item.id, { description: event.target.value })}
                  />
                </div>
                <div>
                  <label>Price</label>
                  <input value={item.price} onChange={(event) => updateMenuItem(item.id, { price: event.target.value })} />
                </div>
                <div>
                  <label>Category</label>
                  <select
                    value={item.categoryId}
                    onChange={(event) => updateMenuItem(item.id, { categoryId: event.target.value })}
                  >
                    {content.menuCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Featured</label>
                  <select
                    value={item.featured ? "yes" : "no"}
                    onChange={(event) => updateMenuItem(item.id, { featured: event.target.value === "yes" })}
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
                <div>
                  <label>Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      const dataUrl = await fileToDataUrl(file);
                      updateMenuItem(item.id, { image: dataUrl });
                    }}
                  />
                  {item.image && <img src={item.image} alt={item.name} style={{ marginTop: "12px", borderRadius: "12px" }} />}
                </div>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      menuItems: prev.menuItems.filter((entry) => entry.id !== item.id)
                    }))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: "40px" }}>
          <div className="admin-actions" style={{ justifyContent: "space-between" }}>
            <h2>Gallery</h2>
            <button
              className="button button-outline"
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  gallery: [
                    ...prev.gallery,
                    {
                      id: createId("gallery"),
                      title: "New Image",
                      description: "",
                      image: ""
                    }
                  ]
                }))
              }
            >
              Add Image
            </button>
          </div>
          <div className="grid" style={{ marginTop: "16px" }}>
            {content.gallery.map((item) => (
              <div key={item.id} className="card admin-grid">
                <div>
                  <label>Title</label>
                  <input value={item.title} onChange={(event) => updateGalleryItem(item.id, { title: event.target.value })} />
                </div>
                <div>
                  <label>Description</label>
                  <textarea
                    value={item.description}
                    rows={3}
                    onChange={(event) => updateGalleryItem(item.id, { description: event.target.value })}
                  />
                </div>
                <div>
                  <label>Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      const dataUrl = await fileToDataUrl(file);
                      updateGalleryItem(item.id, { image: dataUrl });
                    }}
                  />
                  {item.image && <img src={item.image} alt={item.title} style={{ marginTop: "12px", borderRadius: "12px" }} />}
                </div>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      gallery: prev.gallery.filter((entry) => entry.id !== item.id)
                    }))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>

        {status && <p style={{ marginTop: "24px" }}>{status}</p>}
      </div>
    </div>
  );
}
