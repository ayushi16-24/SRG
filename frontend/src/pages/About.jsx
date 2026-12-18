import { useState } from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO } from "../data/srgCatalog.js";
import { MailIcon, PhoneIcon, ShieldCheckIcon, WhatsAppIcon } from "../components/Icons.jsx";

const TIMELINE = [
  ["01", "The Foundation", "Learning through local routes around Jaipur, building practical understanding of road conditions and passenger care."],
  ["02", "Service Expansion", "Expanded into local rides, family travel, outstation journeys, group movement, and wedding transportation."],
  ["03", "Interstate Network", "Built transport partnerships across Delhi NCR, Agra, Uttarakhand, Char Dham, Himachal, and Kashmir."],
  ["04", "Nationwide Reach", "Added Force Urbania, Tempo Travellers, and coaches to serve families, pilgrims, and corporate groups across India."],
  ["05", "4 May 2024", "Incorporated as SRG Holidays Pvt. Ltd. (MCA CIN & MSME Udyam registered Jaipur travel company)."],
];

const SOLUTIONS = [
  ["Local & City Cabs", "Half-day and full-day city sightseeing and hourly rentals.", "/cabs"],
  ["Outstation Taxi", "One-way and round-trip highway travel across India.", "/cabs"],
  ["Airport Transfers", "On-time pickups and drops at major Indian airports.", "/airport-transfers"],
  ["Tour & Holiday Travel", "Custom family tours across Rajasthan, Char Dham, Himachal, Kashmir & Goa.", "/packages"],
  ["Wedding & Event Transport", "Luxury bridal cars, baraat vehicles, and coordinated guest shuttles.", "/wedding-transportation"],
  ["Corporate Mobility", "Scheduled executive cars, employee transport, and conference logistics.", "/corporate-travel"],
];

const DOC_SLIDES = [
  { title: "MCA Certificate of Incorporation", code: `CIN: ${COMPANY_INFO.cin}`, detail: `Incorporated on ${COMPANY_INFO.incorporated} under the Ministry of Corporate Affairs, Government of India.` },
  { title: "MSME Udyam Registration", code: `Udyam No: ${COMPANY_INFO.udyam}`, detail: "Registered Micro, Small & Medium Enterprise in Jaipur, Rajasthan for Passenger Transport & Tour Services." },
  { title: "Registered Office Verification", code: "Jaipur, Rajasthan", detail: COMPANY_INFO.address },
  { title: "Official Travel Desk", code: COMPANY_INFO.phone, detail: `Official Email: ${COMPANY_INFO.email} | Alt: ${COMPANY_INFO.altPhone}` },
];

export default function About() {
  const [docOpen, setDocOpen] = useState(false);
  const [docIdx, setDocIdx] = useState(0);

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">About SRG Holidays Pvt. Ltd.</p>
          <h1>Your Journey Deserves Better Planning.</h1>
          <p>
            From everyday city rides to long-distance family holidays across India, SRG Holidays Pvt. Ltd. brings together thoughtful route planning, clear communication, and dependable coordination from our Jaipur head office.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.4rem" }}>
            <a className="btn whatsapp pill sm" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> WhatsApp</a>
            <a className="btn orange pill sm" href={COMPANY_INFO.phoneHref}><PhoneIcon size={15} /> Call Us</a>
            <a className="btn ghost-light pill sm" href={`mailto:${COMPANY_INFO.email}`}><MailIcon size={15} /> Email Us</a>
          </div>
        </div>
      </section>

      {/* Stat Strip */}
      <section className="block" style={{ padding: "2rem 0", borderBottom: "1px solid var(--border)" }}>
        <div className="wrap grid-4">
          <div className="card" style={{ padding: "1.15rem" }}>
            <strong style={{ fontSize: "1.2rem", color: "var(--navy)" }}>Pan-India Network</strong>
            <span className="muted">40+ Destinations &amp; Major Airports</span>
          </div>
          <div className="card" style={{ padding: "1.15rem" }}>
            <strong style={{ fontSize: "1.2rem", color: "var(--navy)" }}>Incorporated 4 May 2024</strong>
            <span className="muted">Jaipur, Rajasthan Head Office</span>
          </div>
          <div className="card" style={{ padding: "1.15rem" }}>
            <strong style={{ fontSize: "1.2rem", color: "var(--navy)" }}>End-to-End Mobility</strong>
            <span className="muted">Cabs, Fleet, Corporate, Wedding &amp; Tours</span>
          </div>
          <div className="card" style={{ padding: "1.15rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexDirection: "row" }}>
            <div>
              <strong style={{ fontSize: "1.05rem", color: "var(--emerald)" }}>MCA &amp; MSME</strong>
              <span className="muted" style={{ display: "block" }}>Verified Registrations</span>
            </div>
            <button type="button" className="btn sm orange" onClick={() => { setDocIdx(0); setDocOpen(true); }}>
              View Docs
            </button>
          </div>
        </div>
      </section>

      {/* Company Background, Mission, Vision & Leadership */}
      <section className="block ivory">
        <div className="wrap two">
          <div style={{ display: "grid", gap: "1.25rem" }}>
            <div>
              <p className="eyebrow">Who We Are</p>
              <h2>Local Understanding. Wider Travel Reach.</h2>
              <p style={{ color: "var(--charcoal)" }}>
                SRG Holidays Pvt. Ltd. was incorporated on {COMPANY_INFO.incorporated} in Jaipur, Rajasthan. The company brings together the practical road-travel and transport experience of its leadership team, built over the years through day-to-day trip planning, route coordination, and customer service.
              </p>
              <p style={{ color: "var(--charcoal)" }}>
                We arrange local city travel, airport transfers, outstation cabs, tour journeys, wedding transportation, and corporate mobility through a growing nationwide network of verified transport partners.
              </p>
            </div>

            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="card" style={{ padding: "1.2rem" }}>
                <h3 style={{ color: "var(--orange)" }}>Our Mission</h3>
                <p className="muted" style={{ color: "var(--charcoal)" }}>
                  To deliver clear, punctual, and comfortable road travel and holiday coordination across India where every passenger feels personally supported from quote to drop-off.
                </p>
              </div>
              <div className="card" style={{ padding: "1.2rem" }}>
                <h3 style={{ color: "var(--navy)" }}>Our Vision</h3>
                <p className="muted" style={{ color: "var(--charcoal)" }}>
                  To be India&apos;s most trusted customer-first mobility and holiday planning partner, connecting cities, shrines, and heritage destinations seamlessly.
                </p>
              </div>
            </div>

            <div>
              <h3>Leadership Team</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "0.75rem" }}>
                <div className="card" style={{ padding: "1.15rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.55rem" }}>
                    <span className="avatar-circle" style={{ background: "var(--orange)" }}>SK</span>
                    <div>
                      <strong style={{ display: "block" }}>{COMPANY_INFO.founder}</strong>
                      <span className="muted" style={{ fontSize: "0.78rem" }}>{COMPANY_INFO.founderTitle}</span>
                    </div>
                  </div>
                  <p className="muted" style={{ fontSize: "0.82rem", color: "var(--charcoal)" }}>
                    With ten years of practical experience in road transport and travel planning, Sachin guides service development, vehicle arrangements, driver coordination, and long-term direction.
                  </p>
                </div>

                <div className="card" style={{ padding: "1.15rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.55rem" }}>
                    <span className="avatar-circle">RK</span>
                    <div>
                      <strong style={{ display: "block" }}>{COMPANY_INFO.coFounder}</strong>
                      <span className="muted" style={{ fontSize: "0.78rem" }}>{COMPANY_INFO.coFounderTitle}</span>
                    </div>
                  </div>
                  <p className="muted" style={{ fontSize: "0.82rem", color: "var(--charcoal)" }}>
                    Rahul brings hands-on expertise in trip operations, route coordination, and customer support, ensuring smooth execution for families, groups, and corporate travellers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3 style={{ marginBottom: "0.75rem" }}>Verified Company Profile</h3>
            <table className="info-table">
              <tbody>
                <tr><th>Legal Name</th><td>{COMPANY_INFO.legalName}</td></tr>
                <tr><th>Founder &amp; CEO</th><td>{COMPANY_INFO.founder}</td></tr>
                <tr><th>Co-Founder</th><td>{COMPANY_INFO.coFounder}</td></tr>
                <tr><th>Incorporated</th><td>{COMPANY_INFO.incorporated}</td></tr>
                <tr><th>MCA CIN</th><td>{COMPANY_INFO.cin}</td></tr>
                <tr><th>MSME Udyam</th><td>{COMPANY_INFO.udyam}</td></tr>
                <tr><th>Registered Office</th><td>{COMPANY_INFO.address}</td></tr>
                <tr><th>Phone</th><td><a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a> · <a href={COMPANY_INFO.altPhoneHref}>{COMPANY_INFO.altPhone}</a></td></tr>
                <tr><th>Official Email</th><td><a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">Our Journey</p>
            <h2>Growing Step by Step</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
            {TIMELINE.map(([step, title, desc]) => (
              <div className="step-card" key={step}>
                <span className="step-num">{step}</span>
                <h3>{title}</h3>
                <p className="muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Services */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Our Travel Services</p>
              <h2>One Company. Complete Travel Solutions.</h2>
            </div>
            <Link className="btn sm orange" to="/book">Plan Your Trip →</Link>
          </div>
          <div className="grid-3">
            {SOLUTIONS.map(([title, text, to]) => (
              <div className="card" style={{ padding: "1.35rem" }} key={title}>
                <div style={{ color: "var(--orange)", marginBottom: "0.45rem" }}><ShieldCheckIcon size={22} /></div>
                <h3>{title}</h3>
                <p className="muted" style={{ marginBottom: "0.85rem", color: "var(--charcoal)" }}>{text}</p>
                <Link className="text-link" to={to}>Explore {title} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {docOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Registration Documents">
          <div className="modal-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <span className="muted">{docIdx + 1} / {DOC_SLIDES.length} · Verified Credentials</span>
              <button type="button" className="btn ghost sm" onClick={() => setDocOpen(false)}>✕ Close</button>
            </div>
            <div className="notice navy" style={{ marginBottom: "1rem" }}>
              <h3 style={{ marginBottom: "0.25rem" }}>{DOC_SLIDES[docIdx].title}</h3>
              <p style={{ margin: "0 0 0.4rem", fontWeight: 700, color: "var(--navy)" }}>{DOC_SLIDES[docIdx].code}</p>
              <p style={{ margin: 0 }}>{DOC_SLIDES[docIdx].detail}</p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button type="button" className="btn ghost sm" onClick={() => setDocIdx((i) => (i - 1 + DOC_SLIDES.length) % DOC_SLIDES.length)}>‹ Previous</button>
              <button type="button" className="btn sm orange" onClick={() => setDocIdx((i) => (i + 1) % DOC_SLIDES.length)}>Next ›</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
