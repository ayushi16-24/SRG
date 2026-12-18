import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import Photo from "../components/Photo.jsx";
import { getDestinationImage, getRegionForState } from "../lib/media.js";

const REGIONS = ["All", "Rajasthan", "Himalayas & Hills", "North & Heritage", "West & South"];

export default function Destinations() {
  const [searchParams] = useSearchParams();
  const { items, error } = useList("/api/destinations/");
  const [region, setRegion] = useState("All");
  const [query, setQuery] = useState(() => searchParams.get("q") || "");

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = query.trim().toLowerCase();
    return items.filter((d) => {
      if (region !== "All" && (d.region || getRegionForState(d.state)) !== region) return false;
      if (q && !`${d.name} ${d.state || ""} ${d.summary || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, region, query]);

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Explore Incredible India</p>
          <h1>45+ Indian Destinations with SRG Holidays</h1>
          <p>
            Outstation cabs and customized tour itineraries across Rajasthan, Char Dham, Uttarakhand, Himachal, Kashmir, Kerala, Goa, Ladakh, and heritage North India.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="filter-bar">
            <div className="chips" role="group" aria-label="Filter destinations by region">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`chip ${region === r ? "active" : ""}`}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search city or state..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search destinations"
            />
          </div>

          <ListState items={items} error={error} emptyText="Destinations are being updated. Call +91 9649274278.">
            {filtered.length === 0 ? (
              <div className="notice orange">No destinations match “{query}”. Try another city or reset filters.</div>
            ) : (
              <div className="grid-4">
                {filtered.map((d) => (
                  <article className="card" key={d.id}>
                    <Photo
                      src={getDestinationImage(d)}
                      alt={d.photo_alt || d.name}
                      name={d.name}
                      credit={d.photo_credit}
                      slug={d.slug}
                      state={d.state}
                    />
                    <div className="card-body">
                      <h3>{d.name}</h3>
                      {d.summary && <p>{d.summary}</p>}
                      <div className="card-foot">
                        <Link to={`/destinations/${d.slug || d.id}`} className="text-link">Explore →</Link>
                        <Link to={`/book?kind=tour&destination=${encodeURIComponent(d.name)}`} className="btn sm orange">
                          Plan Trip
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
