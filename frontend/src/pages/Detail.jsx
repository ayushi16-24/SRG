import { Link, useParams } from "react-router-dom";
import { useItem } from "../useList.js";
import Photo from "../components/Photo.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import { COMPANY_INFO } from "../data/srgCatalog.js";
import { PhoneIcon, WhatsAppIcon } from "../components/Icons.jsx";
import { getDestinationImage } from "../lib/media.js";

export function DetailShell({ path, render }) {
  const { id } = useParams();
  const { item, error } = useItem(`${path}${id}/`);
  if (error) {
    return (
      <section className="block">
        <div className="wrap">
          <div className="notice orange">
            <p className="err" style={{ margin: 0 }}>This page could not be found.</p>
            <Link to="/" className="text-link" style={{ display: "inline-block", marginTop: "0.5rem" }}>
              ← Return to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }
  if (!item) {
    return (
      <section className="block">
        <div className="wrap">
          <p className="muted">Loading details…</p>
        </div>
      </section>
    );
  }
  return render(item);
}

export function DestinationDetail() {
  return (
    <DetailShell
      path="/api/destinations/"
      render={(d) => (
        <>
          <section className="sub-hero">
            <div className="wrap">
              <p className="eyebrow">{[d.state, d.region].filter(Boolean).join(" · ") || "Indian Destination"}</p>
              <h1>{d.name} Tours &amp; Cab Services</h1>
              <p>{d.summary || `Outstation cabs, airport transfers, and customized tour itineraries for ${d.name}.`}</p>
            </div>
          </section>

          <section className="block ivory">
            <div className="wrap two">
              <div style={{ display: "grid", gap: "1.25rem" }}>
                <div className="card">
                  <Photo
                    src={getDestinationImage(d)}
                    alt={d.photo_alt || d.name}
                    name={d.name}
                    credit={d.photo_credit}
                    slug={d.slug}
                    state={d.state}
                  />
                  <div className="card-body">
                    <h3>Explore {d.name} with SRG Holidays</h3>
                    <p>
                      Travel comfortably to {d.name} in a clean, sanitized AC Sedan, Maruti Ertiga, Innova Crysta, Force Urbania, or Tempo Traveller with an experienced chauffeur.
                    </p>
                    {d.highlights?.length > 0 && (
                      <>
                        <h4 style={{ marginTop: "0.75rem", marginBottom: "0.35rem" }}>Key Highlights</h4>
                        <ul className="highlights">
                          {d.highlights.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                      </>
                    )}
                    {d.best_time && (
                      <p className="muted" style={{ marginTop: "0.5rem" }}>
                        <strong>Best Time to Visit:</strong> {d.best_time}
                      </p>
                    )}
                    <div className="card-foot">
                      <Link className="btn ghost sm" to="/destinations">← All Destinations</Link>
                      <a className="btn whatsapp sm" href={`${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(`Hello SRG Holidays, I would like to enquire about visiting ${d.name}.`)}`} target="_blank" rel="noreferrer">
                        <WhatsAppIcon size={15} /> WhatsApp Enquiry
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <EnquiryForm defaultKind="tour" defaultDestination={d.name} compactHeader />
              </div>
            </div>
          </section>
        </>
      )}
    />
  );
}

export function PackageDetail() {
  return (
    <DetailShell
      path="/api/packages/"
      render={(p) => {
        const waMsg = `Hello SRG Holidays, I want to enquire about the tour package: ${p.title} (${p.duration || "Custom Dates"}).`;
        return (
          <>
            <section className="sub-hero">
              <div className="wrap">
                <p className="eyebrow">{[p.category, p.duration].filter(Boolean).join(" · ") || "Tour Package"}</p>
                <h1>{p.title}</h1>
                {p.places_covered && <p style={{ fontWeight: 600, color: "#FDBA74", marginBottom: "0.45rem" }}>{p.places_covered}</p>}
                {p.summary && <p>{p.summary}</p>}
              </div>
            </section>

            <section className="block ivory">
              <div className="wrap two">
                <div style={{ display: "grid", gap: "1.35rem" }}>
                  <div className="card">
                    <div className="photo-box">
                      <img src={p.image_url || "/images/dest-jaipur.jpg"} alt={p.title} />
                      {p.duration && <span className="photo-tag">{p.duration}</span>}
                    </div>
                    <div className="card-body">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                        <div>
                          <span className="muted">Starting Price</span>
                          <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--orange)" }}>
                            {p.starting_price || "Price on Request"}
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                          <a className="btn whatsapp sm" href={`${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noreferrer">
                            <WhatsAppIcon size={15} /> WhatsApp Enquiry
                          </a>
                          <a className="btn sm" href={COMPANY_INFO.phoneHref}>
                            <PhoneIcon size={14} /> Call Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Overview */}
                  <div className="form-card">
                    <h2>Package Overview</h2>
                    <p style={{ color: "var(--charcoal)", marginBottom: "1rem" }}>
                      {p.overview || p.summary}
                    </p>
                    {p.places_list?.length > 0 && (
                      <>
                        <h3 style={{ marginBottom: "0.5rem" }}>Places Covered</h3>
                        <div className="spec-pills">
                          {p.places_list.map((place) => (
                            <span className="spec-pill" key={place}>{place}</span>
                          ))}
                        </div>
                      </>
                    )}
                    {p.highlights?.length > 0 && (
                      <>
                        <h3 style={{ marginTop: "1.15rem", marginBottom: "0.5rem" }}>Key Highlights</h3>
                        <ul className="highlights">
                          {p.highlights.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                      </>
                    )}
                  </div>

                  {/* Day-wise Detailed Itinerary */}
                  {p.itinerary_days?.length > 0 && (
                    <div className="form-card">
                      <h2>Day-Wise Travel Plan</h2>
                      <div className="itinerary-list" style={{ marginTop: "0.85rem" }}>
                        {p.itinerary_days.map((day, idx) => (
                          <div className="itinerary-day" key={idx}>
                            <strong>{day.title}</strong>
                            {day.description && <p style={{ margin: 0, fontSize: "0.9rem" }}>{day.description}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Inclusions, Exclusions & Important Info */}
                  {(p.inclusions_list?.length > 0 || p.exclusions_list?.length > 0 || p.important_info_list?.length > 0) && (
                    <div className="form-card" style={{ display: "grid", gap: "1.25rem" }}>
                      {p.inclusions_list?.length > 0 && (
                        <div>
                          <h3 style={{ color: "var(--emerald)" }}>Inclusions</h3>
                          <ul className="highlights">
                            {p.inclusions_list.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      )}
                      {p.exclusions_list?.length > 0 && (
                        <div>
                          <h3 style={{ color: "#B91C1C" }}>Exclusions</h3>
                          <ul className="highlights">
                            {p.exclusions_list.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      )}
                      {p.important_info_list?.length > 0 && (
                        <div className="notice navy">
                          <strong>Important Travel Information</strong>
                          <ul className="highlights" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                            {p.important_info_list.map((info) => <li key={info}>{info}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div style={{ position: "sticky", top: "90px" }}>
                  <EnquiryForm
                    defaultKind="tour"
                    defaultService="Tour Packages"
                    defaultDestination={p.title}
                  />
                  <div style={{ marginTop: "1rem", textAlign: "center" }}>
                    <Link className="text-link" to="/packages">← Back to All Tour Packages</Link>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      }}
    />
  );
}
