import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import { getVehicleImage } from "../lib/media.js";

const FILTERS = ["All", "Hatchback & Sedan", "SUV & MUV", "Tempo Traveller & Urbania", "Luxury & Tourist Buses"];

function groupFor(v) {
  const t = `${v.name} ${v.category || ""}`.toLowerCase();
  if (t.includes("bus") || t.includes("luxury")) return "Luxury & Tourist Buses";
  if (t.includes("tempo") || t.includes("urbania")) return "Tempo Traveller & Urbania";
  if (t.includes("suv") || t.includes("muv") || t.includes("innova") || t.includes("ertiga")) return "SUV & MUV";
  return "Hatchback & Sedan";
}

export default function Fleet() {
  const { items, error } = useList("/api/vehicles/");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (!items) return [];
    if (filter === "All") return items;
    return items.filter((v) => groupFor(v) === filter);
  }, [items, filter]);

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Our Fleet</p>
          <h1>Clean, AC Vehicles for Every Group Size</h1>
          <p>
            Hatchbacks, Sedans, SUVs, Maruti Ertiga, Toyota Innova, Innova Crysta, Tempo Travellers, Force Urbania, Luxury Cars, and Tourist Buses across India.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="filter-bar">
            <div className="chips" role="group" aria-label="Vehicle category filter">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip ${filter === f ? "active" : ""}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="muted">All vehicles include verified chauffeur &amp; pre-confirmed trip terms</span>
          </div>

          <ListState items={items} error={error} emptyText="Vehicle details are being updated. Call +91 9649274278.">
            <div className="grid">
              {filtered.map((v) => (
                <article className="card" key={v.id}>
                  <div className="photo-box">
                    <img src={getVehicleImage(v)} alt={v.name} loading="lazy" />
                    {v.category && <span className="photo-tag">{v.category}</span>}
                  </div>
                  <div className="card-body">
                    <h3>{v.name}</h3>
                    <div className="spec-pills">
                      {v.seats && <span className="spec-pill">{v.seats} Seats</span>}
                      {v.luggage && <span className="spec-pill">{v.luggage}</span>}
                      <span className="spec-pill">{v.ac_info || "AC · Chauffeur Driven"}</span>
                    </div>
                    {v.summary && <p>{v.summary}</p>}
                    {v.ideal_for && <p className="muted" style={{ fontSize: "0.78rem" }}>Ideal for: {v.ideal_for}</p>}
                    <div className="card-foot">
                      <Link className="btn sm orange" to={`/book?kind=cab&vehicle=${encodeURIComponent(v.name)}`}>
                        Enquire Now →
                      </Link>
                      <span className="muted" style={{ fontSize: "0.78rem" }}>GPS · Verified Driver</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ListState>
        </div>
      </section>
    </>
  );
}
