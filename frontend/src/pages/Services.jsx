import { Link } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import { ServiceIcon } from "../components/Icons.jsx";

export default function Services() {
  const { items, error } = useList("/api/services/");

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Our Services</p>
          <h1>Every Journey, Handled with Care</h1>
          <p>
            From punctual airport pickups and outstation cabs to wedding convoys, corporate travel, and customized India tour packages.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <ListState items={items} error={error} emptyText="Services are being updated. Call +91 9649274278.">
            <div className="grid-4">
              {items?.map((s) => (
                <article className="card" style={{ padding: "1.35rem", gap: "0.6rem" }} key={s.id}>
                  <div className="why-icon" style={{ width: 44, height: 44 }}>
                    <div style={{ width: 22, height: 22 }}><ServiceIcon name={s.name} /></div>
                  </div>
                  <h3>{s.name}</h3>
                  <p className="muted" style={{ flex: 1, color: "var(--charcoal)" }}>{s.summary}</p>
                  {s.highlights?.length > 0 && (
                    <ul className="highlights" style={{ margin: "0.25rem 0 0.5rem", fontSize: "0.82rem" }}>
                      {s.highlights.slice(0, 2).map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <Link className="text-link" to={`/book?service=${encodeURIComponent(s.name)}`}>
                    Enquire Now →
                  </Link>
                </article>
              ))}
            </div>
          </ListState>
        </div>
      </section>
    </>
  );
}
