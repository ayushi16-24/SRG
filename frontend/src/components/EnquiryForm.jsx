import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { submitEnquiry } from "../api.js";
import { useList } from "../useList.js";
import { COMPANY_INFO } from "../data/srgCatalog.js";
import { PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

const ENQUIRY_TABS = [
  { id: "cab", label: "Outstation Cab", service: "Outstation Taxi", defaultTripType: "Round Trip" },
  { id: "tour", label: "Tour Package", service: "Tour Packages", defaultTripType: "Custom Tour Package" },
  { id: "airport", label: "Airport Transfer", service: "Airport Transfers", defaultTripType: "Airport Pickup" },
  { id: "local", label: "Local Hourly Cab", service: "Local Cab Services", defaultTripType: "Local 8hr / 80km" },
  { id: "corporate", label: "Corporate Travel", service: "Corporate Travel", defaultTripType: "Corporate / Event" },
  { id: "wedding", label: "Wedding Transportation", service: "Wedding Transportation", defaultTripType: "Wedding Fleet" },
];

const TRIP_TYPES = [
  "One-Way",
  "Round Trip",
  "Multi-City",
  "Local 8hr / 80km",
  "Airport Pickup",
  "Airport Drop",
  "Custom Tour Package",
  "Corporate / Event",
  "Wedding Fleet",
];

function buildInitial(searchParams, overrides = {}) {
  const rawKind = overrides.kind || searchParams.get("kind") || "cab";
  const validKind = ENQUIRY_TABS.some((t) => t.id === rawKind) ? rawKind : "cab";
  const matchedTab = ENQUIRY_TABS.find((t) => t.id === validKind) || ENQUIRY_TABS[0];

  return {
    kind: validKind,
    name: "",
    phone: "",
    whatsapp_number: "",
    email: "",
    service: overrides.service || searchParams.get("service") || matchedTab.service,
    destination: overrides.destination || searchParams.get("destination") || searchParams.get("drop") || "",
    trip_type: overrides.trip_type || searchParams.get("trip_type") || matchedTab.defaultTripType,
    flight_number: overrides.flight_number || searchParams.get("flight") || "",
    pickup_location: overrides.pickup_location || searchParams.get("pickup") || "",
    drop_location: overrides.drop_location || searchParams.get("drop") || "",
    travel_date: overrides.travel_date || searchParams.get("date") || "",
    return_date: overrides.return_date || "",
    pickup_time: overrides.pickup_time || "",
    vehicle_preference: overrides.vehicle_preference || searchParams.get("vehicle") || "",
    passengers: Number(overrides.passengers || searchParams.get("passengers")) || 2,
    message: overrides.message || searchParams.get("note") || "",
    website: "",
  };
}

export default function EnquiryForm({ defaultKind, defaultService, defaultDestination, compactHeader = false }) {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() =>
    buildInitial(searchParams, {
      kind: defaultKind,
      service: defaultService,
      destination: defaultDestination,
    })
  );
  const [status, setStatus] = useState({ state: "idle", error: "", referenceId: null });
  const services = useList("/api/services/");
  const vehicles = useList("/api/vehicles/");

  useEffect(() => {
    if (defaultKind || defaultService || defaultDestination) {
      setForm((prev) => ({
        ...prev,
        ...(defaultKind ? { kind: defaultKind } : {}),
        ...(defaultService ? { service: defaultService } : {}),
        ...(defaultDestination ? { destination: defaultDestination, drop_location: prev.drop_location || defaultDestination } : {}),
      }));
    }
  }, [defaultKind, defaultService, defaultDestination]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleTabSelect = (tab) => {
    setForm((f) => ({
      ...f,
      kind: tab.id,
      service: tab.service,
      trip_type: tab.defaultTripType,
    }));
    setStatus({ state: "idle", error: "", referenceId: null });
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (form.return_date && form.travel_date && form.return_date < form.travel_date) {
      setStatus({ state: "error", error: "Drop / return date cannot be before pickup date.", referenceId: null });
      return;
    }

    setStatus({ state: "sending", error: "", referenceId: null });
    const payload = Object.fromEntries(
      Object.entries(form).filter(([k, v]) => k === "website" || v !== "")
    );
    payload.passengers = Number(form.passengers) || 1;

    try {
      const saved = await submitEnquiry(payload);
      setStatus({ state: "done", error: "", referenceId: saved?.id || null });
      setForm(buildInitial(new URLSearchParams(), { kind: form.kind }));
    } catch (err) {
      setStatus({ state: "error", error: err.message, referenceId: null });
    }
  }

  function openWhatsApp() {
    const lines = [
      "Hello SRG Holidays Pvt. Ltd.,",
      `Enquiry Type: ${ENQUIRY_TABS.find((t) => t.id === form.kind)?.label || form.kind}`,
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      form.destination ? `Destination: ${form.destination}` : "",
      form.pickup_location ? `Pickup: ${form.pickup_location}` : "",
      form.drop_location ? `Drop: ${form.drop_location}` : "",
      form.travel_date ? `Pickup Date: ${form.travel_date} ${form.pickup_time || ""}` : "",
      form.vehicle_preference ? `Vehicle: ${form.vehicle_preference}` : "",
      `Passengers: ${form.passengers}`,
      form.message ? `Notes: ${form.message}` : "",
    ].filter(Boolean);
    window.open(`${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  if (status.state === "done") {
    return (
      <div className="form-card">
        <div className="notice">
          <h3 style={{ marginBottom: "0.4rem" }}>
            Enquiry Confirmed{status.referenceId ? ` · Ref #SRG-${status.referenceId}` : ""}!
          </h3>
          <p style={{ margin: "0 0 0.85rem" }}>
            Thank you for reaching out to SRG Holidays Pvt. Ltd. Our Jaipur operations desk has received your request and will contact you shortly with confirmed vehicle availability and transparent pricing.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a className="btn sm whatsapp" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={15} /> Follow Up on WhatsApp
            </a>
            <a className="btn sm orange" href={COMPANY_INFO.phoneHref}>
              <PhoneIcon size={14} /> Call {COMPANY_INFO.phone}
            </a>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => setStatus({ state: "idle", error: "", referenceId: null })}
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      {!compactHeader && (
        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
          <p className="eyebrow">Instant Travel Desk</p>
          <h2 style={{ marginBottom: "0.35rem" }}>Plan Your Trip with SRG Experts</h2>
          <p className="muted">Zero upfront payment — get a verified vehicle and transparent fare quote.</p>
        </div>
      )}

      <div className="service-tabs" role="tablist" aria-label="Select service category">
        {ENQUIRY_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={form.kind === t.id}
            className={`service-tab ${form.kind === t.id ? "active" : ""}`}
            onClick={() => handleTabSelect(t)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form className="form" onSubmit={onSubmit}>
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

        <label>
          Full Name *
          <input required placeholder="e.g. Rahul Sharma" value={form.name} onChange={set("name")} />
        </label>

        <label>
          Mobile Number *
          <input required type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} />
        </label>

        <label>
          WhatsApp Number
          <input type="tel" placeholder="Same as mobile or alternate" value={form.whatsapp_number} onChange={set("whatsapp_number")} />
        </label>

        <label>
          Email Address
          <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
        </label>

        <label>
          Destination
          <input placeholder="e.g. Udaipur, Char Dham, Goa" value={form.destination} onChange={set("destination")} />
        </label>

        <label>
          Trip Type
          <select value={form.trip_type} onChange={set("trip_type")}>
            {TRIP_TYPES.map((tt) => (
              <option key={tt} value={tt}>{tt}</option>
            ))}
          </select>
        </label>

        <label>
          Pickup Location
          <input placeholder="e.g. Jaipur Airport / Hotel / Home" value={form.pickup_location} onChange={set("pickup_location")} />
        </label>

        <label>
          Drop Location
          <input placeholder="e.g. Jodhpur / Delhi IGI Terminal 3" value={form.drop_location} onChange={set("drop_location")} />
        </label>

        <label>
          Pickup Date
          <input type="date" value={form.travel_date} onChange={set("travel_date")} />
        </label>

        <label>
          Pickup Time
          <input type="time" value={form.pickup_time} onChange={set("pickup_time")} />
        </label>

        <label>
          Drop / Return Date
          <input type="date" value={form.return_date} onChange={set("return_date")} />
        </label>

        <label>
          Vehicle Type
          <select value={form.vehicle_preference} onChange={set("vehicle_preference")}>
            <option value="">Suggest Best Vehicle</option>
            {(vehicles.items || []).map((v) => (
              <option key={v.id} value={v.name}>
                {v.name}{v.seats ? ` (${v.seats} Seater)` : ""}
              </option>
            ))}
          </select>
        </label>

        <label>
          Number of Passengers
          <input type="number" min="1" max="100" value={form.passengers} onChange={set("passengers")} />
        </label>

        {form.kind === "airport" ? (
          <label>
            Flight Number (Optional)
            <input placeholder="e.g. AI 491 / 6E 214" value={form.flight_number} onChange={set("flight_number")} />
          </label>
        ) : (
          <label>
            Service Category
            <select value={form.service} onChange={set("service")}>
              <option value="">Select Service</option>
              {(services.items || []).map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </label>
        )}

        <label className="full">
          Additional Requirements
          <textarea
            rows="3"
            placeholder="Share hotel category, luggage count, stops en route, senior citizen needs, or wedding decor details..."
            value={form.message}
            onChange={set("message")}
          />
        </label>

        <div className="full" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center", justifyContent: "space-between", marginTop: "0.25rem" }}>
          {status.state === "error" && <p className="err" style={{ width: "100%", margin: 0 }}>{status.error}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button className="btn orange pill" type="submit" disabled={status.state === "sending"}>
              {status.state === "sending" ? "Submitting Enquiry..." : "Submit Trip Enquiry →"}
            </button>
            <button className="btn whatsapp pill" type="button" onClick={openWhatsApp}>
              <WhatsAppIcon size={16} /> Enquire on WhatsApp
            </button>
          </div>
          <Link to="/privacy" className="muted" style={{ fontSize: "0.76rem" }}>Protected &amp; confidential</Link>
        </div>
      </form>
    </div>
  );
}
