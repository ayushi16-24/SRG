import { useMemo, useState } from "react";
import { useList } from "../useList.js";
import ListState from "./ListState.jsx";

export default function FaqList({ limit = 0, showCategories = false }) {
  const { items, error } = useList("/api/faqs/");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = useMemo(() => {
    if (!items) return ["All"];
    const set = new Set(items.map((f) => f.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    if (!items) return [];
    let list = selectedCat === "All" ? items : items.filter((f) => f.category === selectedCat);
    if (limit > 0) list = list.slice(0, limit);
    return list;
  }, [items, selectedCat, limit]);

  return (
    <ListState items={items} error={error} emptyText="Frequently asked questions will appear here soon.">
      {showCategories && categories.length > 2 && (
        <div className="chips" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCat === cat ? "active" : ""}`}
              onClick={() => setSelectedCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
      <div className="faq-list">
        {filtered.map((f) => (
          <details className="faq-item" key={f.id}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </ListState>
  );
}
