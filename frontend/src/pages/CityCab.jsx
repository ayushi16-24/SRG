import { Link, useParams } from "react-router-dom";
import { useItem, useList } from "../useList.js";
import { getVehicleImage } from "../lib/media.js";
import EnquiryForm from "../components/EnquiryForm.jsx";
import FaqList from "../components/FaqList.jsx";
import { FEATURED_CAB_ROUTES, RAJASTHAN_CAB_CITIES } from "../data/srgCatalog.js";

export default function CityCab() {
  const { slug } = useParams();
  const key = (slug || "jaipur").toLowerCase();
  const routeRes = useItem(`/api/routes/${key}/`);
  const vehiclesRes = useList("/api/vehicles/");

  const route = routeRes.item;
  const fallbackName = key.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const title = route?.title || `${fallbackName} Cab & Taxi Service`;
  const origin = route?.origin || fallbackName;
  const destinationCity = route?.destination_city || "";
  const region = route?.region || "India";
  const overview =
    route?.overview ||
    `Reliable local sightseeing, airport transfers, and outstation cab rentals for ${fallbackName} with verified SRG Holidays chauffeurs.`;
  const heroImage = route?.image_path || "/images/dest-jaipur.jpg";
  const stops = route?.popular_stops_list || ["Major Sightseeing Monuments", "City Railway Station & Airport", "Nearby Pilgrimage & Heritage Stops"];
  const routeVehicles = route?.vehicle_options_list || [];
  const routeFaqs = route?.faqs_list || [];

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">{region} · Cab &amp; Route Guide</p>
          <h1>{title}</h1>
          <p>{overview}</p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
            <span className="hero-badge">
              Distance: {route?.distance_info || "Confirmed per pickup point"}
            </span>
            <span className="hero-badge">
              Duration: {route?.duration_info || "Depends on route & halts"}
            </span>
            <span className="hero-badge" style={{ background: "rgba(234, 88, 12, 0.85)", color: "#FFFFFF" }}>
              Fare: {route?.fare_info || "Confirmed on Quote (Editable in Admin)"}
            </span>
          </div>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap two">
          <div style={{ display: "grid", gap: "1.35rem" }}>
            <div className="card">
              <img src={heroImage} alt={title} style={{ width: "100%", height: 260, objectFit: "cover" }} />
              <div className="card-body">
                <h3>Route Information &amp; Highlights</h3>
                <p>{overview}</p>

                <table className="info-table" style={{ marginTop: "0.75rem" }}>
                  <tbody>
                    <tr>
                      <th>Origin</th>
                      <td>{origin}</td>
                    </tr>
                    {destinationCity && (
                      <tr>
                        <th>Destination / Coverage</th>
                        <td>{destinationCity}</td>
                      </tr>
                    )}
                    <tr>
                      <th>Distance</th>
                      <td>{route?.distance_info || "Confirmed on Quote (based on exact pickup & drop)"}</td>
                    </tr>
                    <tr>
                      <th>Estimated Travel Time</th>
                      <td>{route?.duration_info || "Confirmed with itinerary & highway stops"}</td>
                    </tr>
                    <tr>
                      <th>Fare Information</th>
                      <td style={{ fontWeight: 700, color: "var(--orange)" }}>
                        {route?.fare_info || "Transparent Pre-Confirmed Quote"}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <h4 style={{ marginTop: "1rem", marginBottom: "0.45rem" }}>Popular Stops &amp; Sightseeing</h4>
                <div className="spec-pills">
                  {stops.map((s) => (
                    <span className="spec-pill" key={s}>{s}</span>
                  ))}
                </div>

                {routeVehicles.length > 0 && (
                  <>
                    <h4 style={{ marginTop: "1rem", marginBottom: "0.45rem" }}>Recommended Vehicle Options</h4>
                    <ul className="highlights">
                      {routeVehicles.map((rv) => <li key={rv}>{rv}</li>)}
                    </ul>
                  </>
                )}
              </div>
            </div>

            {/* Related Routes & Cities */}
            <div className="sidebar-card">
              <h3 style={{ marginBottom: "0.75rem" }}>Explore Other Popular Routes &amp; Cities</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {FEATURED_CAB_ROUTES.slice(0, 8).map((rt) => (
                  <Link key={rt.slug} className="quick-tag" to={`/routes/${rt.slug}`}>{rt.label}</Link>
                ))}
                {RAJASTHAN_CAB_CITIES.slice(0, 5).map((c) => (
                  <Link key={c.slug} className="quick-tag" to={`/cabs/${c.slug}`}>{c.name} Cabs</Link>
                ))}
              </div>
            </div>
          </div>

          <div style={{ position: "sticky", top: "90px" }}>
            <EnquiryForm
              defaultKind="cab"
              defaultService="Outstation Taxi"
              defaultDestination={destinationCity || origin}
            />
          </div>
        </div>
      </section>

      {/* Vehicle Options Cards */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Available Fleet</p>
              <h2>Vehicles Available for {title}</h2>
            </div>
            <Link className="text-link" to="/fleet">Compare All 10 Vehicles →</Link>
          </div>
          <div className="grid-4">
            {(vehiclesRes.items || []).filter((v) => v.is_featured).slice(0, 4).map((v) => (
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
                  </div>
                  <div className="card-foot">
                    <Link
                      className="btn sm orange"
                      to={`/book?kind=cab&vehicle=${encodeURIComponent(v.name)}&pickup=${encodeURIComponent(origin)}&drop=${encodeURIComponent(destinationCity || origin)}`}
                    >
                      Enquire Now →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Route FAQs + General FAQs */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head center">
            <h2>{title} — Frequently Asked Questions</h2>
          </div>

          {routeFaqs.length > 0 ? (
            <div className="faq-list" style={{ marginBottom: "2rem" }}>
              {routeFaqs.map((item, idx) => (
                <details className="faq-item" key={idx} open={idx === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          ) : (
            <FaqList limit={5} />
          )}
        </div>
      </section>
    </>
  );
}
