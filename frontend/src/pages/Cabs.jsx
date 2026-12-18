import { Link } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import { ServiceIcon } from "../components/Icons.jsx";
import { FEATURED_CAB_ROUTES, OTHER_CAB_REGIONS, RAJASTHAN_CAB_CITIES } from "../data/srgCatalog.js";
import { getVehicleImage } from "../lib/media.js";

const CAB_CATEGORIES = [
  { name: "Local Cab Services", desc: "Flexible 8hr/80km and full-day city rides for shopping, meetings, and local visits." },
  { name: "Outstation Taxi", desc: "Reliable intercity highway travel across India with verified, route-experienced drivers." },
  { name: "One-Way Taxi", desc: "Point-to-point drops between major hubs without paying full return fare." },
  { name: "Round Trip Taxi", desc: "Dedicated car and chauffeur staying with you across multi-day return trips." },
  { name: "Sightseeing Taxi", desc: "Curated fort, palace, temple, and scenic monument tours paced around your family." },
  { name: "Luxury Car Rental", desc: "Premium executive cars for VIP guests, corporate CXOs, and royal celebrations." },
  { name: "Family Travel", desc: "Spacious Ertiga, Innova, and Innova Crysta MUVs with generous boot space." },
  { name: "Group Transportation", desc: "12–25 seater Tempo Travellers, Force Urbania vans, and 27–42 seater Tourist Buses." },
];

export default function Cabs() {
  const vehicles = useList("/api/vehicles/");

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">SRG Cab Services</p>
          <h1>Chauffeur-Driven Cabs &amp; Group Transport Across India</h1>
          <p>
            From Jaipur local sightseeing and Rajasthan intercity taxis to Char Dham Yatra, Delhi NCR, and Pan-India outstation rentals.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
            <Link className="btn orange pill" to="/book?kind=cab">Book a Cab Now →</Link>
            <Link className="btn ghost-light pill" to="/fleet">Compare All 10 Vehicles</Link>
          </div>
        </div>
      </section>

      {/* 8 Core Cab Service Categories */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Tailored Mobility</p>
              <h2>Cab Services We Offer</h2>
              <p className="sec-sub">Choose the service model that fits your journey — every cab includes a verified driver.</p>
            </div>
          </div>

          <div className="grid-4">
            {CAB_CATEGORIES.map((c) => (
              <article className="card" style={{ padding: "1.3rem" }} key={c.name}>
                <div className="why-icon" style={{ width: 42, height: 42 }}>
                  <div style={{ width: 22, height: 22 }}><ServiceIcon name={c.name} /></div>
                </div>
                <h3>{c.name}</h3>
                <p className="muted" style={{ flex: 1, color: "var(--charcoal)" }}>{c.desc}</p>
                <div style={{ marginTop: "0.85rem" }}>
                  <Link className="text-link" to={`/book?kind=cab&service=${encodeURIComponent(c.name)}`}>
                    Enquire Now →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 10-Vehicle Fleet Cards */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Clean, AC &amp; Verified</p>
              <h2>Choose Your Vehicle</h2>
              <p className="sec-sub">Hatchbacks, Sedans, SUVs, Maruti Ertiga, Toyota Innova, Innova Crysta, Tempo Traveller, Force Urbania, Luxury Cars &amp; Tourist Buses.</p>
            </div>
          </div>

          <ListState items={vehicles.items} error={vehicles.error} emptyText="Fleet details are being updated.">
            <div className="grid">
              {vehicles.items?.map((v) => (
                <article className="card" key={v.id}>
                  <div className="photo-box">
                    <img src={getVehicleImage(v)} alt={v.name} loading="lazy" />
                    {v.category && <span className="photo-tag">{v.category}</span>}
                  </div>
                  <div className="card-body">
                    <h3>{v.name}</h3>
                    <div className="spec-pills">
                      {v.seats && <span className="spec-pill">{v.seats} Seater</span>}
                      {v.luggage && <span className="spec-pill">{v.luggage}</span>}
                      <span className="spec-pill">{v.ac_info || "AC · Verified Driver"}</span>
                    </div>
                    <p>{v.summary || v.ideal_for}</p>
                    <div className="card-foot">
                      <Link className="btn sm orange" to={`/book?kind=cab&vehicle=${encodeURIComponent(v.name)}`}>
                        Enquire Now →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ListState>
        </div>
      </section>

      {/* City-Wise Routes & Regional Cab Pages */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">City &amp; Highway Coverage</p>
              <h2>City-Wise Cab Routes &amp; Regional Networks</h2>
              <p className="sec-sub">Click any route or city for route information, popular stops, vehicle options, and FAQs.</p>
            </div>
          </div>

          <div className="grid-3">
            <div className="sidebar-card">
              <h3 style={{ marginBottom: "0.85rem", color: "var(--orange)" }}>Popular Intercity Routes</h3>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {FEATURED_CAB_ROUTES.map((rt) => (
                  <Link key={rt.slug} className="mega-city-link" to={`/routes/${rt.slug}`}>
                    <span>{rt.label}</span>
                    <span>→</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-card">
              <h3 style={{ marginBottom: "0.85rem", color: "var(--navy)" }}>Rajasthan Cab Cities</h3>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {RAJASTHAN_CAB_CITIES.map((c) => (
                  <Link key={c.slug} className="mega-city-link" to={`/cabs/${c.slug}`}>
                    <span>{c.name} Taxi Service</span>
                    <span>→</span>
                  </Link>
                ))}
                <Link className="mega-city-link" to="/routes/rajasthan-taxi">
                  <span>All Rajasthan Network</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div className="sidebar-card">
              <h3 style={{ marginBottom: "0.85rem", color: "var(--navy)" }}>Regional Cab Services</h3>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {OTHER_CAB_REGIONS.map((r) => (
                  <Link key={r.name} className="mega-city-link" to={`/routes/${r.regionalSlug}`}>
                    <span>{r.name} Cab Service</span>
                    <span>→</span>
                  </Link>
                ))}
                <Link className="mega-city-link" to="/cabs/char-dham">
                  <span>Char Dham Yatra Cabs</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
