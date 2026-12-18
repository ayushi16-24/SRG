import EnquiryForm from "../components/EnquiryForm.jsx";
import { FeatureIcon } from "../components/Icons.jsx";

const WEDDING_SERVICES = [
  { title: "Wedding Car Rental", desc: "Chauffeur-driven sedans and premium cars for bride, groom, and close family functions across Rajasthan & India.", icon: "car" },
  { title: "Luxury Wedding Cars", desc: "Immaculate executive luxury sedans and premium SUVs with optional floral ribbon decor on request.", icon: "shield" },
  { title: "Guest Transportation", desc: "Seamless airport, railway station, and hotel-to-venue shuttles so every wedding guest arrives comfortably.", icon: "users" },
  { title: "Baraat Vehicles", desc: "Coordinated fleet lineups for baraat processions, sangeet nights, and destination palace weddings.", icon: "compass" },
  { title: "Tempo Travellers & Urbania", desc: "12–17 seater Force Urbania vans and pushback Tempo Travellers for family contingents.", icon: "map" },
  { title: "Group Transportation", desc: "27–42 seater AC luxury tourist coaches for outstation wedding parties and large guest lists.", icon: "clock" },
];

export default function WeddingTransport() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Royal Wedding &amp; Event Fleet</p>
          <h1>Wedding Car Rental &amp; Guest Transportation</h1>
          <p>
            Planning a palace wedding in Jaipur, Udaipur, Jodhpur, or a celebration anywhere in India? Let SRG Holidays coordinate every bridal car, baraat vehicle, and guest shuttle with precision.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="two" style={{ marginBottom: "2.75rem", alignItems: "center" }}>
            <div className="card">
              <img src="/images/fleet-luxury.jpg" alt="Luxury Wedding Car Fleet SRG Holidays" style={{ width: "100%", height: 320, objectFit: "cover" }} />
            </div>
            <div className="form-card">
              <p className="eyebrow">Dedicated Fleet Coordinator</p>
              <h2>Seamless Hospitality for Every Wedding Guest</h2>
              <p style={{ color: "var(--charcoal)" }}>
                Destination weddings run on tight ceremony schedules. From VIP airport pickups in Innova Crystas and luxury sedans to multi-day Tempo Traveller shuttles between resorts, our team keeps every arrival punctual and dignified.
              </p>
              <ul className="highlights">
                <li>Single coordinator for airport, station &amp; venue transfers</li>
                <li>Uniformed, courteous chauffeurs familiar with palace venues</li>
                <li>Mix of Luxury Sedans, Innova Crysta, Urbania &amp; Coaches</li>
              </ul>
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: "2.75rem" }}>
            {WEDDING_SERVICES.map((w) => (
              <article className="why-card" key={w.title}>
                <div className="why-icon"><FeatureIcon type={w.icon} size={22} /></div>
                <h3>{w.title}</h3>
                <p className="muted" style={{ color: "var(--charcoal)" }}>{w.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "1.15rem" }}>
              <p className="eyebrow">Wedding Transport Desk</p>
              <h2>Request Your Wedding Fleet Proposal</h2>
              <p className="muted">Share your wedding city, function dates, and approximate guest vehicle requirements.</p>
            </div>
            <EnquiryForm defaultKind="wedding" defaultService="Wedding Transportation" compactHeader />
          </div>
        </div>
      </section>
    </>
  );
}
