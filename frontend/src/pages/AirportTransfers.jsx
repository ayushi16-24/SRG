import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useList } from "../useList.js";
import EnquiryForm from "../components/EnquiryForm.jsx";
import { NAV_AIRPORTS } from "../data/srgCatalog.js";

export default function AirportTransfers() {
  const [searchParams] = useSearchParams();
  const airportsRes = useList("/api/airports/");
  const [selectedAirport, setSelectedAirport] = useState(() => searchParams.get("airport") || "");
  const [transferMode, setTransferMode] = useState("Airport Pickup");

  const airports = airportsRes.items?.length ? airportsRes.items : NAV_AIRPORTS;

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">24×7 Airport Transfers</p>
          <h1>Every Airport. Every City. One Trusted Service.</h1>
          <p>
            Punctual airport pickups and drops at Jaipur, Delhi, Dehradun, Goa, Bangalore, Mumbai, Hyderabad, Ahmedabad, Lucknow, Indore &amp; Chandigarh with live flight tracking.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Airports We Serve Across India</h2>
              <p className="sec-sub">Click any airport below to pre-fill your pickup or drop enquiry.</p>
            </div>
            <div className="chips" role="group" aria-label="Airport transfer direction">
              {["Airport Pickup", "Airport Drop"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`chip ${transferMode === mode ? "active" : ""}`}
                  onClick={() => setTransferMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="mosaic-4" style={{ marginBottom: "2.75rem" }}>
            {airports.map((a) => (
              <button
                key={a.name}
                type="button"
                className="mosaic-card"
                style={{ border: selectedAirport === a.name ? "3px solid var(--orange)" : "none", cursor: "pointer", textAlign: "left", padding: 0 }}
                onClick={() => {
                  setSelectedAirport(a.name);
                  document.getElementById("airport-booking-form")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <img src={a.image_path || a.image || "/images/dest-jaipur.jpg"} alt={a.name} loading="lazy" />
                <span className="iata-overlay-tag">{a.iata_code || a.code}</span>
                <div className="mosaic-overlay">
                  <span className="mosaic-title">{a.name}</span>
                  <span className="mosaic-meta">{a.city} · 24×7 Pickup &amp; Drop</span>
                </div>
              </button>
            ))}
          </div>

          <div id="airport-booking-form" style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "1.15rem" }}>
              <p className="eyebrow">{transferMode}</p>
              <h2>
                {selectedAirport
                  ? `${transferMode}: ${selectedAirport}`
                  : `Book Your ${transferMode}`}
              </h2>
              <p className="muted">
                Share your flight number, terminal, travel date, and passenger count — our chauffeur awaits you on arrival.
              </p>
            </div>
            <EnquiryForm
              key={`${selectedAirport}-${transferMode}`}
              defaultKind="airport"
              defaultService="Airport Transfers"
              defaultDestination={selectedAirport}
              compactHeader
            />
          </div>
        </div>
      </section>
    </>
  );
}
