import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import { PACKAGE_CATEGORIES } from "../data/srgCatalog.js";

export default function Packages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { items, error } = useList("/api/packages/");
  const [category, setCategory] = useState(() => searchParams.get("category") || "All");
  const [query, setQuery] = useState(() => searchParams.get("q") || "");

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (category !== "All") {
        const hay = `${p.category || ""} ${p.title || ""} ${p.places_covered || ""} ${p.destination_name || ""}`.toLowerCase();
        if (!hay.includes(category.toLowerCase())) return false;
      }
      if (q) {
        const hay = `${p.title} ${p.category} ${p.places_covered} ${p.summary} ${p.destination_name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, category, query]);

  const selectCategory = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") next.delete("category");
    else next.set("category", cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Curated Indian Holidays</p>
          <h1>Tour Packages Across India</h1>
          <p>
            Rajasthan royal circuits, Golden Temple, Char Dham Yatra, Kashmir, Himachal, Goa &amp; spiritual tours — customized around your travel dates with transparent pricing.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="filter-bar">
            <div className="chips" role="group" aria-label="Tour package categories">
              {PACKAGE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category.toLowerCase() === cat.toLowerCase() ? "active" : ""}`}
                  onClick={() => selectCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search destination or package..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tour packages"
            />
          </div>

          <ListState items={items} error={error} emptyText="Tour packages are being updated. Call +91 9649274278 for custom quotes.">
            {filtered.length === 0 ? (
              <div className="notice orange">
                <strong>Custom Package Available:</strong> No preset package matched “{query || category}”.{" "}
                <Link to={`/book?kind=tour&destination=${encodeURIComponent(query || category)}`} className="text-link">
                  Request a Custom Tour Quote →
                </Link>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map((p) => (
                  <article className="card" key={p.id}>
                    <div className="photo-box">
                      <img src={p.image_url || "/images/dest-jaipur.jpg"} alt={p.title} loading="lazy" />
                      {p.duration && <span className="photo-tag">{p.duration}</span>}
                    </div>
                    <div className="card-body">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                        <span className="eyebrow" style={{ margin: 0 }}>{p.category || p.destination_name || "Tour Package"}</span>
                        <span className="price-badge">{p.starting_price || "Price on Request"}</span>
                      </div>
                      <h3>
                        <Link to={`/packages/${p.slug || p.id}`} style={{ textDecoration: "none" }}>{p.title}</Link>
                      </h3>
                      {p.places_covered && (
                        <p className="muted" style={{ fontSize: "0.8rem", fontWeight: 600 }}>{p.places_covered}</p>
                      )}
                      {p.summary && <p>{p.summary}</p>}
                      {p.highlights?.length > 0 && (
                        <ul className="highlights" style={{ marginTop: "0.25rem" }}>
                          {p.highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}
                        </ul>
                      )}
                      <div className="card-foot">
                        <Link to={`/packages/${p.slug || p.id}`} className="btn sm ghost">View Details</Link>
                        <Link
                          to={`/book?kind=tour&destination=${encodeURIComponent(p.title)}&note=${encodeURIComponent("Package Enquiry: " + p.title)}`}
                          className="btn sm orange"
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </ListState>
        </div>
      </section>
    </>
  );
}
