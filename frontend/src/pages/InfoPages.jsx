import { Link } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import FaqList from "../components/FaqList.jsx";
import { FeatureIcon, StarIcon } from "../components/Icons.jsx";
import {
  COMPANY_INFO,
  FEATURED_CAB_ROUTES,
  NAV_AIRPORTS,
  PACKAGE_DROPDOWN_REGIONS,
  RAJASTHAN_CAB_CITIES,
} from "../data/srgCatalog.js";

export function FaqsPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Help &amp; Guidance</p>
          <h1>Frequently Asked Questions</h1>
          <p>
            Clear answers regarding cab booking, taxi services, tour packages, airport transfers, corporate &amp; wedding fleets, vehicles, and payment terms.
          </p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap">
          <FaqList showCategories />
          <div style={{ textAlign: "center", marginTop: "2.25rem" }}>
            <p className="muted" style={{ marginBottom: "0.75rem" }}>Still have a question for our Jaipur travel desk?</p>
            <Link className="btn orange pill" to="/contact">Contact SRG Support →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function TestimonialsPage() {
  const { items, error } = useList("/api/testimonials/");

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Verified Customer Reviews</p>
          <h1>Trusted by Families &amp; Travellers Across India</h1>
          <p>Real feedback shared by SRG Holidays Pvt. Ltd. guests across Rajasthan tours, Force Urbania family trips, and intercity cab journeys.</p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <ListState items={items} error={error} emptyText="Reviews are being updated.">
            <div className="grid-3">
              {items?.map((t) => (
                <article className="testimonial-card" key={t.id}>
                  <div className="stars-row" aria-label={`${t.rating || 5} stars`}>
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <StarIcon key={i} size={15} />
                    ))}
                  </div>
                  <p style={{ margin: 0, color: "var(--charcoal)" }}>“{t.text}”</p>
                  <div className="reviewer-row">
                    <span className="avatar-circle">{t.initials || t.author?.slice(0, 2).toUpperCase()}</span>
                    <div>
                      <strong style={{ display: "block", fontSize: "0.9rem" }}>{t.author}</strong>
                      <span className="muted" style={{ fontSize: "0.76rem" }}>
                        {[t.trip_label, t.location].filter(Boolean).join(" · ") || "Verified Traveller"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ListState>
        </div>
      </section>
    </>
  );
}

export function WhySRGPage() {
  const pillars = [
    ["Transparent Pricing", "All route rates, daily km slabs, and inclusions are shared clearly before trip confirmation.", "tag"],
    ["Verified Chauffeurs", "Experienced, courteous drivers trained for city heritage tours and Himalayan routes.", "users"],
    ["24×7 Support", "Dedicated Jaipur operations desk reachable on phone and WhatsApp before and during travel.", "clock"],
    ["Punctual Pickups", "Live flight-tracked airport arrivals and pre-shared driver details ahead of departure.", "shield"],
    ["Comfortable Vehicles", "Clean AC Hatchbacks, Sedans, Ertiga, Innova Crysta, Urbania, Tempo Travellers & Coaches.", "car"],
    ["Nationwide Travel Network", "Serving Rajasthan, Delhi NCR, Uttarakhand, Himachal, Kashmir, UP, Gujarat, Goa & South India.", "map"],
    ["Customized Travel Planning", "Every holiday package and multi-city itinerary tailored to your family's schedule.", "compass"],
    ["Hassle-Free Booking", "Zero upfront payment required to enquire — get a prompt human callback or WhatsApp quote.", "shield"],
  ];

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Why Travel With SRG</p>
          <h1>Built on Accountability, Clarity &amp; Hospitality</h1>
          <p>Why thousands of families, pilgrims, and corporate guests rely on SRG Holidays Pvt. Ltd. across India.</p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap">
          <div className="why-cards" style={{ marginBottom: "2.5rem" }}>
            {pillars.map(([title, desc, icon]) => (
              <div className="why-card" key={title}>
                <div className="why-icon"><FeatureIcon type={icon} size={22} /></div>
                <h3>{title}</h3>
                <p className="muted">{desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <Link className="btn orange pill" to="/book">Plan Your Trip with SRG →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Careers at SRG Holidays Pvt. Ltd.</p>
          <h1>Build India&apos;s Trusted Travel Experience With Us</h1>
          <p>Join our Jaipur operations, fleet dispatch, and holiday consulting teams.</p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="form-card" style={{ display: "grid", gap: "1rem" }}>
            <h2>Growing Our Jaipur &amp; Operations Desk</h2>
            <p style={{ color: "var(--charcoal)", margin: 0 }}>
              SRG Holidays Pvt. Ltd. is expanding across travel consulting, corporate &amp; wedding fleet coordination, digital customer support, and verified chauffeur partnerships.
            </p>
            <div className="notice navy">
              <strong>How to Apply:</strong> Send your CV or fleet/operations background to{" "}
              <a href={`mailto:${COMPANY_INFO.email}`}><strong>{COMPANY_INFO.email}</strong></a> or call{" "}
              <a href={COMPANY_INFO.phoneHref}><strong>{COMPANY_INFO.phone}</strong></a>.
            </div>
            <div>
              <Link className="btn orange" to="/contact">Visit Contact &amp; Partner Desk →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SitemapPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Directory</p>
          <h1>Website Sitemap</h1>
          <p>Quick access to all pages, cab cities, highway routes, tour packages, airports, and policies on SRG Holidays.</p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap grid-3">
          <div className="sidebar-card">
            <h3>Main Pages</h3>
            <div className="footer-links" style={{ marginTop: "0.65rem" }}>
              <Link to="/" style={{ color: "var(--navy)" }}>Home</Link>
              <Link to="/cabs" style={{ color: "var(--navy)" }}>Cab Services</Link>
              <Link to="/fleet" style={{ color: "var(--navy)" }}>Vehicle Fleet</Link>
              <Link to="/packages" style={{ color: "var(--navy)" }}>Tour Packages</Link>
              <Link to="/destinations" style={{ color: "var(--navy)" }}>Destinations</Link>
              <Link to="/airport-transfers" style={{ color: "var(--navy)" }}>Airport Transfers</Link>
              <Link to="/corporate-travel" style={{ color: "var(--navy)" }}>Corporate Travel</Link>
              <Link to="/wedding-transportation" style={{ color: "var(--navy)" }}>Wedding Transportation</Link>
              <Link to="/blog" style={{ color: "var(--navy)" }}>Travel Blog</Link>
              <Link to="/about" style={{ color: "var(--navy)" }}>About Us</Link>
              <Link to="/why-srg" style={{ color: "var(--navy)" }}>Why Travel With SRG</Link>
              <Link to="/testimonials" style={{ color: "var(--navy)" }}>Testimonials</Link>
              <Link to="/careers" style={{ color: "var(--navy)" }}>Careers</Link>
              <Link to="/faqs" style={{ color: "var(--navy)" }}>FAQs</Link>
              <Link to="/contact" style={{ color: "var(--navy)" }}>Contact Us</Link>
              <Link to="/book" style={{ color: "var(--navy)" }}>Book / Enquire</Link>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Cab Cities &amp; Popular Routes</h3>
            <div className="footer-links" style={{ marginTop: "0.65rem" }}>
              {RAJASTHAN_CAB_CITIES.map((c) => (
                <Link key={c.slug} to={`/cabs/${c.slug}`} style={{ color: "var(--navy)" }}>{c.name} Taxi Service</Link>
              ))}
              {FEATURED_CAB_ROUTES.map((r) => (
                <Link key={r.slug} to={`/routes/${r.slug}`} style={{ color: "var(--navy)" }}>{r.label}</Link>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Packages, Airports &amp; Policies</h3>
            <div className="footer-links" style={{ marginTop: "0.65rem" }}>
              {PACKAGE_DROPDOWN_REGIONS.map((p) => (
                <Link key={p.name} to={`/packages?category=${encodeURIComponent(p.category)}`} style={{ color: "var(--navy)" }}>{p.name} Tour Packages</Link>
              ))}
              {NAV_AIRPORTS.map((a) => (
                <Link key={a.name} to={`/airport-transfers?airport=${encodeURIComponent(a.name)}`} style={{ color: "var(--navy)" }}>{a.name} ({a.code})</Link>
              ))}
              <Link to="/privacy" style={{ color: "var(--navy)" }}>Privacy Policy</Link>
              <Link to="/refunds" style={{ color: "var(--navy)" }}>Refund Policy</Link>
              <Link to="/payment-policy" style={{ color: "var(--navy)" }}>Payment Policy</Link>
              <Link to="/terms" style={{ color: "var(--navy)" }}>Terms &amp; Conditions</Link>
              <Link to="/disclaimer" style={{ color: "var(--navy)" }}>Disclaimer</Link>
              <Link to="/beware-of-frauds" style={{ color: "var(--navy)" }}>Beware of Frauds</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
