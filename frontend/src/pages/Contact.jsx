import { useState } from "react";
import { submitContact } from "../api.js";
import { COMPANY_INFO } from "../data/srgCatalog.js";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "../components/Icons.jsx";

const EMPTY = { name: "", phone: "", email: "", topic: "Outstation Taxi", message: "", website: "" };
const UPCOMING = [
  ["Haridwar", "Uttarakhand"],
  ["Delhi", "Delhi NCR"],
  ["Udaipur", "Rajasthan"],
  ["Ahmedabad", "Gujarat"],
];
const FLEET_TYPES = ["Sedan (Dzire / Etios)", "Maruti Ertiga", "Innova Crysta", "Force Urbania", "Tempo Traveller"];

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: "idle", error: "" });
  const [copied, setCopied] = useState("");
  const [partnerTab, setPartnerTab] = useState("owner");
  const [partnerDone, setPartnerDone] = useState("");
  const [fleetCounts, setFleetCounts] = useState({
    "Sedan (Dzire / Etios)": 1,
    "Maruti Ertiga": 0,
    "Innova Crysta": 1,
    "Force Urbania": 0,
    "Tempo Traveller": 0,
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function copyText(label, value) {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "sending", error: "" });
    try {
      await submitContact({
        name: form.name,
        phone: form.phone,
        ...(form.email ? { email: form.email } : {}),
        topic: form.topic,
        message: form.message,
        website: form.website,
      });
      setStatus({ state: "done", error: "" });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: "error", error: err.message });
    }
  }

  function sendOnWhatsApp() {
    const msg = `Hello SRG Holidays Pvt. Ltd.,\nName: ${form.name || "-"}\nPhone: ${form.phone || "-"}\nTopic: ${form.topic}\nMessage: ${form.message || "Trip enquiry"}`;
    window.open(`${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">24×7 Jaipur Travel Desk</p>
          <h1>Contact SRG Holidays Pvt. Ltd.</h1>
          <p>
            Reach our Jaipur office directly by phone, WhatsApp, or email for cab rentals, tour packages, airport transfers, and B2B partnerships.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
            <a className="btn orange pill sm" href={COMPANY_INFO.phoneHref}><PhoneIcon size={15} /> Call {COMPANY_INFO.phone}</a>
            <a className="btn whatsapp pill sm" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> WhatsApp</a>
            <a className="btn ghost-light pill sm" href={`mailto:${COMPANY_INFO.email}`}><MailIcon size={15} /> {COMPANY_INFO.email}</a>
          </div>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="block ivory">
        <div className="wrap two">
          <div style={{ display: "grid", gap: "1rem" }}>
            <div className="card" style={{ padding: "1.2rem" }}>
              <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                <div className="qc-icon" style={{ background: "var(--navy)" }}><MapPinIcon size={18} /></div>
                <div style={{ flex: 1 }}>
                  <strong>Registered Head Office</strong>
                  <p className="muted" style={{ margin: "0.25rem 0 0.7rem", color: "var(--charcoal)" }}>{COMPANY_INFO.address}</p>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button type="button" className="btn ghost sm" onClick={() => copyText("address", COMPANY_INFO.address)}>
                      {copied === "address" ? "✓ Copied" : "Copy Address"}
                    </button>
                    <a className="btn sm orange" href={COMPANY_INFO.mapUrl} target="_blank" rel="noreferrer">Open Google Maps ↗</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: "1.2rem" }}>
              <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                <div className="qc-icon" style={{ background: "var(--orange)" }}><PhoneIcon size={18} /></div>
                <div style={{ flex: 1 }}>
                  <strong>24×7 Call &amp; Booking Assistance</strong>
                  <p className="muted" style={{ margin: "0.25rem 0 0.7rem", color: "var(--charcoal)" }}>
                    Primary: <a href={COMPANY_INFO.phoneHref}><strong>{COMPANY_INFO.phone}</strong></a><br />
                    Alternate: <a href={COMPANY_INFO.altPhoneHref}><strong>{COMPANY_INFO.altPhone}</strong></a>
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button type="button" className="btn ghost sm" onClick={() => copyText("phone", COMPANY_INFO.phone)}>
                      {copied === "phone" ? "✓ Copied" : "Copy Number"}
                    </button>
                    <a className="btn sm" href={COMPANY_INFO.phoneHref}>Call Now →</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: "1.2rem" }}>
              <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                <div className="qc-icon" style={{ background: "var(--whatsapp)" }}><WhatsAppIcon size={19} /></div>
                <div style={{ flex: 1 }}>
                  <strong>WhatsApp &amp; Email Desk</strong>
                  <p className="muted" style={{ margin: "0.25rem 0 0.7rem", color: "var(--charcoal)" }}>
                    Email: <a href={`mailto:${COMPANY_INFO.email}`}><strong>{COMPANY_INFO.email}</strong></a>
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <a className="btn whatsapp sm" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp →</a>
                    <a className="btn ghost sm" href={`mailto:${COMPANY_INFO.email}`}>Send Email</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="card" style={{ overflow: "hidden" }}>
              <iframe
                title="SRG Holidays Pvt. Ltd. Jaipur Office Location"
                src={COMPANY_INFO.mapEmbedUrl}
                width="100%"
                height="240"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="form-card">
            {status.state === "done" ? (
              <div className="notice">
                <h3>Thank you! Your message has been saved.</h3>
                <p>Our Jaipur travel desk will respond shortly. You can also continue directly on WhatsApp.</p>
                <button type="button" className="btn sm orange" style={{ marginTop: "0.75rem" }} onClick={() => setStatus({ state: "idle", error: "" })}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="form" style={{ gridTemplateColumns: "1fr" }} onSubmit={onSubmit}>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="honeypot-field"
                  value={form.website}
                  onChange={set("website")}
                  aria-hidden="true"
                />
                <h2 style={{ marginBottom: "0.25rem" }}>Send Us a Message</h2>
                <label>Your Full Name *<input required placeholder="Full name" value={form.name} onChange={set("name")} /></label>
                <label>Phone Number *<input required type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} /></label>
                <label>Email Address<input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} /></label>
                <label>Enquiry Topic *
                  <select value={form.topic} onChange={set("topic")}>
                    <option>Outstation Taxi</option>
                    <option>Local / City Cab</option>
                    <option>Airport Transfer</option>
                    <option>Tour Package</option>
                    <option>Wedding Transportation</option>
                    <option>Corporate Travel</option>
                    <option>Partner / General Query</option>
                  </select>
                </label>
                <label>Your Message *<textarea required rows="4" placeholder="Share route, dates, or questions..." value={form.message} onChange={set("message")} /></label>
                {status.state === "error" && <p className="err">{status.error}</p>}
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <button className="btn orange" type="submit" disabled={status.state === "sending"}>
                    {status.state === "sending" ? "Sending..." : "Submit Message →"}
                  </button>
                  <button className="btn whatsapp" type="button" onClick={sendOnWhatsApp}>
                    Send on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Hubs & Partner Network */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Expansion</p>
              <h2>Upcoming Regional Offices</h2>
              <p className="sec-sub">Planned branch hubs — currently all Pan-India bookings are coordinated centrally from Jaipur HQ.</p>
            </div>
          </div>
          <div className="grid-4" style={{ marginBottom: "3.5rem" }}>
            {UPCOMING.map(([city, state]) => (
              <div className="card" style={{ padding: "1.15rem" }} key={city}>
                <span className="spec-pill" style={{ alignSelf: "flex-start", background: "var(--orange-soft)", color: "var(--orange)", marginBottom: "0.5rem" }}>Coming Soon</span>
                <h3>{city}</h3>
                <p className="muted">{state}</p>
              </div>
            ))}
          </div>

          <div className="sec-head">
            <div>
              <p className="eyebrow">SRG Partner &amp; Growth Network</p>
              <h2>Grow Together with SRG Holidays</h2>
            </div>
          </div>

          <div className="partner-grid">
            <div>
              {[
                ["owner", "Single Cab Owner"],
                ["vendor", "Fleet & Vendor Partnership"],
                ["hotel", "Hospitality & Hotel Alliance"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`partner-tab-btn ${partnerTab === id ? "active" : ""}`}
                  onClick={() => { setPartnerTab(id); setPartnerDone(""); }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="form-card">
              {partnerDone ? (
                <div className="notice">
                  <strong>{partnerDone} enquiry prepared!</strong> Please share supporting documents at{" "}
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> or call {COMPANY_INFO.phone}.
                </div>
              ) : partnerTab === "owner" ? (
                <form className="form" onSubmit={(e) => { e.preventDefault(); setPartnerDone("Single Cab Owner"); }}>
                  <h3 className="full">Attach Your Cab with SRG Holidays</h3>
                  <label>Full Name *<input required placeholder="Owner / Driver name" /></label>
                  <label>Phone / WhatsApp *<input required type="tel" placeholder="+91 ..." /></label>
                  <label>City &amp; State *<input required placeholder="e.g. Jaipur, Rajasthan" /></label>
                  <label>Car Name &amp; Model *<input required placeholder="e.g. Innova Crysta / Dzire" /></label>
                  <div className="full"><button className="btn orange" type="submit">Register Cab Interest →</button></div>
                </form>
              ) : partnerTab === "vendor" ? (
                <form className="form" onSubmit={(e) => { e.preventDefault(); setPartnerDone("Fleet & Vendor Partnership"); }}>
                  <h3 className="full">Fleet &amp; Vendor Onboarding</h3>
                  <label>Agency Name *<input required placeholder="Travel agency name" /></label>
                  <label>Contact Phone *<input required type="tel" placeholder="+91 ..." /></label>
                  <div className="full" style={{ display: "grid", gap: "0.45rem" }}>
                    {FLEET_TYPES.map((ft) => (
                      <div key={ft} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.45rem 0.75rem", background: "var(--ivory)", borderRadius: 8, border: "1px solid var(--border)" }}>
                        <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{ft}</span>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <button type="button" className="btn ghost sm" onClick={() => setFleetCounts((c) => ({ ...c, [ft]: Math.max(0, c[ft] - 1) }))}>-</button>
                          <strong style={{ minWidth: 20, textAlign: "center" }}>{fleetCounts[ft]}</strong>
                          <button type="button" className="btn ghost sm" onClick={() => setFleetCounts((c) => ({ ...c, [ft]: c[ft] + 1 }))}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="full"><button className="btn orange" type="submit">Submit Fleet Profile →</button></div>
                </form>
              ) : (
                <form className="form" onSubmit={(e) => { e.preventDefault(); setPartnerDone("Hospitality & Hotel Alliance"); }}>
                  <h3 className="full">Hotel &amp; Property Alliance</h3>
                  <label>Hotel / Resort Name *<input required placeholder="Property name" /></label>
                  <label>City *<input required placeholder="e.g. Udaipur / Kedarnath" /></label>
                  <label>Contact Person &amp; Phone *<input required placeholder="+91 ..." /></label>
                  <label>Category<select><option>3-Star / Boutique</option><option>4-Star / Heritage</option><option>5-Star / Luxury</option><option>Yatra Camp</option></select></label>
                  <div className="full"><button className="btn orange" type="submit">Request B2B Partnership →</button></div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
