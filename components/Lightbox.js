import { useEffect } from "react";

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="lightbox" onClick={onClose} role="presentation">
      <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <div className="lightbox__text">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
        <button type="button" className="button button--ghost" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
