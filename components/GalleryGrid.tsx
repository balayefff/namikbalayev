"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import type { GalleryItem } from "@/lib/data";

type GalleryGridProps = {
  items: GalleryItem[];
};

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid gallery-grid" style={{ marginTop: "32px" }}>
        {items.map((item) => (
          <Reveal key={item.id}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="card"
              style={{ textAlign: "left", cursor: "pointer" }}
            >
              <img src={item.image} alt={item.title} style={{ borderRadius: "16px", marginBottom: "16px" }} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </button>
          </Reveal>
        ))}
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)} role="presentation">
          <div>
            <img src={active.image} alt={active.title} />
            <p style={{ color: "white", marginTop: "16px", textAlign: "center" }}>{active.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
