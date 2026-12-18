import EnquiryForm from "../components/EnquiryForm.jsx";
import { FeatureIcon, ShieldCheckIcon } from "../components/Icons.jsx";
import { COMPANY_INFO } from "../data/srgCatalog.js";

const CORP_SOLUTIONS = [
  { title: "Employee Transportation", desc: "Scheduled daily office commutes, shift rosters, and safe chauffeur-driven sedans and Ertiga/Tempo shuttles.", icon: "users" },
  { title: "Business Travel", desc: "Dedicated executive cars and Innova Crysta SUVs for client meetings, site visits, and intercity business trips.", icon: "car" },
  { title: "Corporate Airport Transfers", desc: "Flight-tracked 24×7 pickups and drops for leadership teams, visiting delegates, and international guests.", icon: "clock" },
  { title: "Conference Transportation", desc: "Multi-vehicle fleet coordination for conventions, trade expos, offsites, and annual summits.", icon: "map" },
  { title: "Event Transportation", desc: "Synchronized group shuttles using Force Urbania vans, Tempo Travellers, and 27–42 seater AC coaches.", icon: "compass" },
];

export default function CorporateTravel() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Corporate &amp; Executive Mobility</p>
          <h1>Dependable Corporate Travel Solutions Across India</h1>
          <p>
            From daily employee commutes and VIP airport pickups to large conference fleets — coordinated with GST-ready billing and dedicated account support.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Business Fleet Services</p>
              <h2>Tailored for Organizations &amp; Event Teams</h2>
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: "2.75rem" }}>
            {CORP_SOLUTIONS.map((s) => (
              <article className="why-card" key={s.title}>
                <div className="why-icon"><FeatureIcon type={s.icon} size={22} /></div>
                <h3>{s.title}</h3>
                <p className="muted" style={{ color: "var(--charcoal)" }}>{s.desc}</p>
              </article>
            ))}
            <article className="why-card" style={{ background: "var(--navy)", color: "#FFFFFF" }}>
              <div className="why-icon" style={{ background: "rgba(249,115,22,0.2)", color: "#FDBA74" }}>
                <ShieldCheckIcon size={22} />
              </div>
              <h3 style={{ color: "#FFFFFF" }}>Verified Corporate Desk</h3>
              <p style={{ color: "#CBD5E1", fontSize: "0.86rem", margin: 0 }}>
                MCA Registered ({COMPANY_INFO.cin}) · Direct coordination from Jaipur HQ across major Indian business hubs.
              </p>
            </article>
          </div>

          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "1.15rem" }}>
              <p className="eyebrow">Corporate Desk Enquiry</p>
              <h2>Request a Corporate Fleet or Event Quote</h2>
              <p className="muted">Share your organization's city, vehicle count, and schedule — our corporate team responds promptly.</p>
            </div>
            <EnquiryForm defaultKind="corporate" defaultService="Corporate Travel" compactHeader />
          </div>
        </div>
      </section>
    </>
  );
}
