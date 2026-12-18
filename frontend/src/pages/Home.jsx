import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import FaqList from "../components/FaqList.jsx";
import { FeatureIcon, MailIcon, MapPinIcon, PhoneIcon, StarIcon, WhatsAppIcon } from "../components/Icons.jsx";
import { COMPANY_INFO, DISCOVERY_STATES, FEATURED_CAB_ROUTES, NAV_AIRPORTS } from "../data/srgCatalog.js";
import { getVehicleImage } from "../lib/media.js";

const FALLBACK_HERO_SLIDES = [
  { id: "h1", title: "Hawa Mahal, Jaipur", location_label: "Jaipur, Rajasthan", image_url: "/images/dest-jaipur.jpg", cta_link: "/destinations/jaipur" },
  { id: "h2", title: "Taj Mahal, Agra", location_label: "Agra, Uttar Pradesh", image_url: "/images/dest-agra.jpg", cta_link: "/destinations/agra" },
  { id: "h3", title: "Lake Pichola, Udaipur", location_label: "Udaipur, Rajasthan", image_url: "/images/dest-udaipur.jpg", cta_link: "/destinations/udaipur" },
  { id: "h4", title: "Dal Lake, Srinagar", location_label: "Kashmir Valley", image_url: "/images/dest-kashmir.jpg", cta_link: "/destinations/kashmir" },
  { id: "h5", title: "Jaisalmer Golden Fort", location_label: "Jaisalmer & Thar Desert", image_url: "/images/hero-jaisalmer.jpg", cta_link: "/destinations/jaisalmer" },
  { id: "h6", title: "Kedarnath Temple", location_label: "Kedarnath, Uttarakhand", image_url: "/images/dest-kedarnath.jpg", cta_link: "/cabs/char-dham" },
  { id: "h7", title: "Kerala Backwaters", location_label: "Alleppey, Kerala", image_url: "/images/dest-kerala.jpg", cta_link: "/destinations/kerala" },
  { id: "h8", title: "India Gate, New Delhi", location_label: "New Delhi", image_url: "/images/hero-delhi.jpg", cta_link: "/cabs/delhi" },
];

const WHY_PILLARS = [
  { title: "Transparent Pricing", desc: "Clear route quotes and per-km terms confirmed upfront with zero hidden charges.", icon: "tag" },
  { title: "Verified Chauffeurs", desc: "Police-verified, route-experienced drivers trained in family and highway hospitality.", icon: "users" },
  { title: "24×7 Support", desc: "Round-the-clock Jaipur operations desk over phone and WhatsApp throughout your trip.", icon: "clock" },
  { title: "Punctual Pickups", desc: "Flight-tracked airport arrivals and pre-scheduled chauffeur dispatch before departure.", icon: "shield" },
  { title: "Comfortable Vehicles", desc: "Clean, sanitized AC Sedans, Ertiga, Innova Crysta, Urbania, Tempo Travellers & Buses.", icon: "car" },
  { title: "Nationwide Travel Network", desc: "Seamless cabs and tours across Rajasthan, Himalayas, North, West & South India.", icon: "map" },
  { title: "Customized Travel Planning", desc: "Every holiday itinerary paced around your family, dates, and sightseeing priorities.", icon: "compass" },
  { title: "Hassle-Free Booking", desc: "Enquire in seconds online or via WhatsApp with instant human confirmation.", icon: "shield" },
];

const QUICK_SERVICES = [
  { title: "Airport Transfer", subtitle: "On-Time Pickups", to: "/airport-transfers" },
  { title: "Local & Hourly", subtitle: "Flexible Packages", to: "/cabs" },
  { title: "Outstation Cabs", subtitle: "One-Way & Round Trip", to: "/cabs" },
  { title: "Wedding Cars", subtitle: "Luxury Fleet", to: "/wedding-transportation" },
  { title: "Corporate & Events", subtitle: "Business Travel", to: "/corporate-travel" },
  { title: "Tour Package", subtitle: "Popular Destinations", to: "/packages" },
  { title: "Custom Tour", subtitle: "Travel Your Way", to: "/book", wide: true },
];

const TRUST_BADGES = [
  { label: "4.9 ★", sub: "Google Review", tone: "amber" },
  { label: "24×7", sub: "Support", tone: "sky" },
  { label: "Fixed Fare", sub: "No Hidden Fees", tone: "emerald" },
  { label: "Trusted Travel Agency", sub: "MCA · MSME Approved", tone: "orange", featured: true },
  { label: "Expert", sub: "Drivers", tone: "violet" },
  { label: "50K+", sub: "Happy Customers", tone: "rose" },
  { label: "On-Time", sub: "Pickup", tone: "gold" },
  { label: "SRG", sub: "Holidays Pvt. Ltd.", tone: "teal" },
];

const FEATURED_AIRPORT_ORDER = [
  "Delhi Airport",
  "Jaipur Airport",
  "Dehradun Airport",
  "Goa Airport",
  "Bangalore Airport",
  "Mumbai Airport",
  "Hyderabad Airport",
  "Ahmedabad Airport",
];

const RATING_BREAKDOWN = [
  { stars: 5, pct: 80 },
  { stars: 4, pct: 18 },
  { stars: 3, pct: 3 },
];

const BOOKING_STEPS = [
  ["01", "Share Your Plan", "Tell us your destination, date, and travel needs."],
  ["02", "Confirm Your Ride", "Choose your trip type and get instant booking confirmation."],
  ["03", "Meet Your Driver", "Receive chauffeur and pickup details before departure."],
  ["04", "Travel & Enjoy", "Sit back and enjoy a safe, comfortable and memorable journey across India."],
];

const HOME_PACKAGE_FILTERS = ["All", "Rajasthan", "Golden Temple", "Char Dham Yatra", "Himachal", "Kashmir", "Spiritual Tours", "Goa"];

export default function Home() {
  const navigate = useNavigate();
  const slidesRes = useList("/api/slides/");
  const packagesRes = useList("/api/packages/");
  const vehiclesRes = useList("/api/vehicles/");
  const airportsRes = useList("/api/airports/");
  const testimonialsRes = useList("/api/testimonials/");
  const blogsRes = useList("/api/blogs/");

  const slides = slidesRes.items?.length ? slidesRes.items : FALLBACK_HERO_SLIDES;
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [pkgFilter, setPkgFilter] = useState("All");
  const [reviewPage, setReviewPage] = useState(0);

  const [tripSearch, setTripSearch] = useState({
    from: "Jaipur",
    destination: "",
    date: "",
    travellers: "2",
  });

  useEffect(() => {
    if (slides.length <= 1 || heroPaused) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, heroPaused]);

  const activeSlide = slides[slideIdx % slides.length] || FALLBACK_HERO_SLIDES[0];

  function handleSearchSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tripSearch.from) params.set("pickup", tripSearch.from);
    if (tripSearch.destination) {
      params.set("drop", tripSearch.destination);
      params.set("destination", tripSearch.destination);
    }
    if (tripSearch.date) params.set("date", tripSearch.date);
    if (tripSearch.travellers) params.set("passengers", tripSearch.travellers);
    navigate(`/book?${params.toString()}`);
  }

  const filteredPackages = useMemo(() => {
    const list = packagesRes.items || [];
    if (pkgFilter === "All") return list.slice(0, 6);
    return list
      .filter((p) => `${p.category} ${p.title} ${p.places_covered}`.toLowerCase().includes(pkgFilter.toLowerCase()))
      .slice(0, 6);
  }, [packagesRes.items, pkgFilter]);

  const reviews = testimonialsRes.items || [];
  const totalReviewPages = Math.max(1, Math.ceil(reviews.length / 3));
  const visibleReviews = reviews.slice(reviewPage * 3, reviewPage * 3 + 3);

  const airports = useMemo(() => {
    const items = airportsRes.items || [];
    if (!items.length) return NAV_AIRPORTS;
    const byName = new Map(items.map((a) => [a.name, a]));
    const ordered = FEATURED_AIRPORT_ORDER.map((name) => byName.get(name)).filter(Boolean);
    return ordered.length >= 4 ? ordered : items.slice(0, 8);
  }, [airportsRes.items]);

  return (
    <>
      {/* 1. Full-Frame Cinematic Indian Destinations Hero Slideshow */}
      <section
        className="hero-cinema"
        aria-label="Featured Indian Destinations"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="hero-slides">
          {slides.map((s, idx) => (
            <div className={`hero-slide ${idx === slideIdx % slides.length ? "active" : ""}`} key={s.id || s.title}>
              <img
                className="hero-slide-bg"
                src={s.image_url}
                alt=""
                aria-hidden="true"
                loading={idx < 2 ? "eager" : "lazy"}
              />
              <img
                className="hero-slide-img"
                src={s.image_url}
                alt={s.title}
                loading={idx < 2 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <div className="hero-scrim" aria-hidden="true" />

        <button
          type="button"
          className="hero-arrow prev"
          aria-label="Previous destination slide"
          onClick={() => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)}
        >
          ‹
        </button>
        <button
          type="button"
          className="hero-arrow next"
          aria-label="Next destination slide"
          onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
        >
          ›
        </button>

        <div className="wrap hero-overlay-top">
          <span className="hero-badge">
            MCA &amp; MSME Registered · Jaipur HQ · Pan-India Travel Partner
          </span>
          <Link to={activeSlide.cta_link || "/destinations"} className="hero-location-chip">
            <MapPinIcon size={14} /> {activeSlide.title} · {activeSlide.location_label}
          </Link>
        </div>

        <div className="wrap hero-content-desktop">
          <div className="hero-bottom-bar">
            <div className="hero-headline-box">
              <h1>Discover the Incredible Beauty of India</h1>
              <p>
                Explore India&apos;s most beautiful destinations with comfortable journeys, unforgettable experiences and trusted travel services.
              </p>
            </div>
            <div className="hero-ctas">
              <Link className="btn orange pill" to="/destinations">
                Explore Destinations →
              </Link>
              <a className="btn ghost-light pill" href="#plan-your-trip">
                Plan Your Trip
              </a>
            </div>
          </div>
        </div>

        <div className="hero-dots" role="tablist" aria-label="Slideshow pagination">
          {slides.map((s, idx) => (
            <button
              key={s.id || s.title}
              type="button"
              className={`hero-dot ${idx === slideIdx % slides.length ? "active" : ""}`}
              aria-label={`Show ${s.title}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </section>

      {/* Mobile Caption Strip (keeps hero photo 100% unobstructed on phones) */}
      <div className="hero-mobile-caption">
        <div className="wrap">
          <Link to={activeSlide.cta_link || "/destinations"} className="hero-location-chip">
            <MapPinIcon size={14} /> {activeSlide.title} · {activeSlide.location_label}
          </Link>
          <h1>Discover the Incredible Beauty of India</h1>
          <p>
            Explore India&apos;s most beautiful destinations with comfortable journeys, unforgettable experiences and trusted travel services.
          </p>
          <div className="hero-ctas">
            <Link className="btn orange pill" to="/destinations">
              Explore Destinations →
            </Link>
            <a className="btn ghost-light pill" href="#plan-your-trip">
              Plan Your Trip
            </a>
          </div>
        </div>
      </div>

      {/* Dedicated Trip Search Dock below the hero photo */}
      <section className="hero-search-dock" aria-label="Quick trip planner">
        <div className="wrap">
          <form className="trip-search-bar" onSubmit={handleSearchSubmit} aria-label="Travel search and enquiry bar">
            <div className="ts-field">
              <label htmlFor="hero-from">From</label>
              <input
                id="hero-from"
                type="text"
                placeholder="Pickup City (e.g. Jaipur)"
                value={tripSearch.from}
                onChange={(e) => setTripSearch((f) => ({ ...f, from: e.target.value }))}
              />
            </div>

            <div className="ts-field">
              <label htmlFor="hero-dest">Destination</label>
              <input
                id="hero-dest"
                type="text"
                placeholder="Where to? (Udaipur, Kedarnath, Goa)"
                value={tripSearch.destination}
                onChange={(e) => setTripSearch((f) => ({ ...f, destination: e.target.value }))}
              />
            </div>

            <div className="ts-field">
              <label htmlFor="hero-date">Travel Date</label>
              <input
                id="hero-date"
                type="date"
                value={tripSearch.date}
                onChange={(e) => setTripSearch((f) => ({ ...f, date: e.target.value }))}
              />
            </div>

            <div className="ts-field">
              <label htmlFor="hero-travellers">Number of Travellers</label>
              <select
                id="hero-travellers"
                value={tripSearch.travellers}
                onChange={(e) => setTripSearch((f) => ({ ...f, travellers: e.target.value }))}
              >
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="4">3–4 Travellers</option>
                <option value="6">5–6 Travellers (SUV)</option>
                <option value="12">7–12 Travellers (Traveller)</option>
                <option value="20">13+ Group / Bus</option>
              </select>
            </div>

            <button className="btn orange" type="submit" style={{ height: "44px" }}>
              Search Trips →
            </button>
          </form>
        </div>
      </section>

      {/* 1b. Save 5-10% Every Time Offer & Quick Services */}
      <section className="offer-services-band" aria-label="Travel Services and Savings Offer">
        <div className="wrap">
          <div className="offer-services-grid">
            <div className="offer-copy-col">
              <div className="offer-badge-row">
                <span className="discount-pill">5–10% OFF</span>
                <span className="offer-kicker">Instant Savings · Fast Callback</span>
              </div>
              <h2>Go Anywhere, Save 5–10% Every Time</h2>
              <p className="sec-sub">
                Cabs, tours, hotel stays, and custom travel plans — save 5–10% instantly on every booking with fast call back assistance.
              </p>
              <div className="offer-cta-row">
                <a className="btn orange pill" href={COMPANY_INFO.phoneHref}>
                  <PhoneIcon size={16} /> Call Now: {COMPANY_INFO.phone}
                </a>
                <a className="btn whatsapp pill" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={17} /> WhatsApp Quote
                </a>
              </div>
            </div>

            <div className="quick-services-grid">
              {QUICK_SERVICES.map((svc) => (
                <Link
                  key={svc.title}
                  to={svc.to}
                  className={`qs-tile ${svc.wide ? "wide" : ""}`}
                >
                  <strong>{svc.title}</strong>
                  <span>{svc.subtitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore Incredible India – Destination Discovery */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Destination Discovery</p>
              <h2>Explore Incredible India</h2>
              <p className="sec-sub">
                From royal Rajasthan forts and Himalayan shrines to tranquil Kerala backwaters and Goa coastlines.
              </p>
            </div>
            <Link className="btn ghost sm" to="/destinations">
              View All 45+ Destinations →
            </Link>
          </div>

          <div className="mosaic-5">
            {DISCOVERY_STATES.map((d) => (
              <Link className="discovery-card" key={d.slug} to={`/destinations?q=${encodeURIComponent(d.name)}`}>
                <img src={d.image} alt={`${d.name} tourism`} loading="lazy" />
                <div className="discovery-overlay">
                  <span className="discovery-tag">{d.tag}</span>
                  <span className="discovery-title">{d.name}</span>
                  <span className="discovery-desc">{d.desc}</span>
                  <span className="discovery-cta">Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curated Tour Packages */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Curated Holidays</p>
              <h2>India Tour Packages</h2>
              <p className="sec-sub">
                Rajasthan heritage tours, Golden Temple, Char Dham Yatra, Kashmir, Himachal &amp; family holidays managed end-to-end.
              </p>
            </div>
            <Link className="btn sm" to="/packages">All Tour Packages →</Link>
          </div>

          <div className="chips" style={{ marginBottom: "1.5rem" }} role="group" aria-label="Filter tour packages">
            {HOME_PACKAGE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${pkgFilter === cat ? "active" : ""}`}
                onClick={() => setPkgFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <ListState items={packagesRes.items} error={packagesRes.error} emptyText="Tour packages are being updated.">
            <div className="grid-3">
              {filteredPackages.map((p) => (
                <article className="card" key={p.id}>
                  <div className="photo-box">
                    <img src={p.image_url || "/images/dest-jaipur.jpg"} alt={p.title} loading="lazy" />
                    {p.duration && <span className="photo-tag">{p.duration}</span>}
                  </div>
                  <div className="card-body">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <span className="eyebrow" style={{ margin: 0 }}>{p.category || p.destination_name}</span>
                      <span className="price-badge">{p.starting_price || "Price on Request"}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    {p.highlights?.length > 0 && (
                      <ul className="highlights" style={{ marginTop: "0.35rem" }}>
                        {p.highlights.slice(0, 3).map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                    <div className="card-foot">
                      <Link className="btn sm ghost" to={`/packages/${p.slug || p.id}`}>View Details</Link>
                      <Link className="btn sm orange" to={`/book?kind=tour&destination=${encodeURIComponent(p.title)}&note=${encodeURIComponent("Package Enquiry: " + p.title)}`}>
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ListState>
        </div>
      </section>

      {/* 4. Cab Services, Vehicle Fleet & Popular Intercity Routes */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Chauffeur-Driven Fleet</p>
              <h2>Cabs &amp; Group Transport Across India</h2>
              <p className="sec-sub">
                Local sightseeing, one-way drops, round-trip outstation taxis, Force Urbania, Tempo Travellers &amp; luxury wedding cars.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <Link className="btn sm ghost" to="/cabs">All Cab Services</Link>
              <Link className="btn sm" to="/fleet">Full Fleet (10 Vehicles) →</Link>
            </div>
          </div>

          <div className="grid-4" style={{ marginBottom: "2rem" }}>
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
                    <span className="spec-pill">{v.ac_info || "AC"}</span>
                  </div>
                  <p>{v.ideal_for || v.summary}</p>
                  <div className="card-foot">
                    <Link className="btn sm orange" to={`/book?vehicle=${encodeURIComponent(v.name)}`}>
                      Enquire Now →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="sidebar-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "0.85rem" }}>
              <div>
                <h3 style={{ margin: 0 }}>Popular City-Wise Cab Routes</h3>
                <p className="muted" style={{ fontSize: "0.82rem" }}>Explore dedicated route pages with stops, vehicle options &amp; FAQs.</p>
              </div>
              <Link className="text-link" to="/cabs">Explore All Routes &amp; Cities →</Link>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {FEATURED_CAB_ROUTES.map((rt) => (
                <Link key={rt.slug} to={`/routes/${rt.slug}`} className="quick-tag">
                  {rt.label} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Airport Transfers */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">24×7 Flight-Tracked Pickups</p>
              <h2>Every Airport. Every City. One Trusted Service</h2>
              <p className="sec-sub">
                Travel with confidence wherever you land. Enjoy reliable airport pickups and drops, professional drivers, and seamless transfers across India.
              </p>
            </div>
            <Link className="btn sm ghost" to="/airport-transfers">All Airport Services →</Link>
          </div>

          <div className="mosaic-4">
            {airports.map((a) => (
              <Link
                className="mosaic-card"
                key={a.name}
                to={`/airport-transfers?airport=${encodeURIComponent(a.name)}`}
              >
                <img src={a.image_path || a.image || "/images/dest-jaipur.jpg"} alt={a.name} loading="lazy" />
                <span className="iata-overlay-tag">{a.iata_code || a.code}</span>
                <div className="mosaic-overlay">
                  <span className="mosaic-title">{a.name}</span>
                  <span className="mosaic-meta">{a.city}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose SRG Holidays */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">The SRG Promise</p>
            <h2>Why Choose SRG Holidays Pvt. Ltd.</h2>
            <p className="sec-sub">
              Transparent pricing, verified chauffeurs, 24×7 support, and punctual pickups that make every journey effortless for travellers across India.
            </p>
          </div>

          <div className="trust-badges-strip" aria-label="SRG Holidays trust highlights">
            {TRUST_BADGES.map((b) => (
              <div className={`trust-pill-badge tone-${b.tone} ${b.featured ? "featured" : ""}`} key={b.label}>
                <strong>{b.label}</strong>
                <span>{b.sub}</span>
              </div>
            ))}
          </div>

          <div className="why-cards">
            {WHY_PILLARS.map((item) => (
              <div className="why-card" key={item.title}>
                <div className="why-icon"><FeatureIcon type={item.icon} size={22} /></div>
                <h3>{item.title}</h3>
                <p className="muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 4-Step Booking Process */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">— With SRG Holidays Pvt. Ltd.</p>
            <h2>Book. Confirm. Travel. Enjoy.</h2>
            <p className="sec-sub">
              From local and airport rides to outstation, corporate, wedding, and packages, enjoy seamless bookings and reliable journeys across India.
            </p>
            <span className="steps-pill-tag">Your Journey in 4 Easy Steps</span>
          </div>

          <div className="steps-timeline">
            {BOOKING_STEPS.map(([num, title, desc]) => (
              <div className="step-card" key={num}>
                <span className="step-num">{num}</span>
                <h3>{title}</h3>
                <p className="muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Genuine Customer Testimonials Carousel & Verified Rating Summary */}
      {reviews.length > 0 && (
        <section className="block ivory">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Verified Traveller Feedback</p>
                <h2>What Our Travellers Say</h2>
                <p className="sec-sub">Real feedback from families, pilgrims, and business travellers across India.</p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <button
                  type="button"
                  className="btn ghost sm"
                  aria-label="Previous testimonials"
                  onClick={() => setReviewPage((p) => (p - 1 + totalReviewPages) % totalReviewPages)}
                >
                  ‹ Prev
                </button>
                <button
                  type="button"
                  className="btn ghost sm"
                  aria-label="Next testimonials"
                  onClick={() => setReviewPage((p) => (p + 1) % totalReviewPages)}
                >
                  Next ›
                </button>
                <Link className="btn sm" to="/testimonials">All {reviews.length} Reviews</Link>
              </div>
            </div>

            <div className="rating-summary-card">
              <div className="rating-score-col">
                <span className="verified-pill">● VERIFIED FEEDBACK</span>
                <div className="rating-big">4.9</div>
                <div className="stars-row" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} size={17} />
                  ))}
                </div>
                <span className="muted" style={{ fontSize: "0.86rem" }}>from 50K+ happy travellers</span>
              </div>

              <div className="rating-bars-col">
                {RATING_BREAKDOWN.map((row) => (
                  <div className="rating-bar-row" key={row.stars}>
                    <span className="rb-label">{row.stars}★</span>
                    <div className="rb-track">
                      <div className="rb-fill" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="rb-pct">{row.pct}%</span>
                  </div>
                ))}
                <span className="real-trips-note">✓ Real trips, real travellers</span>
              </div>
            </div>

            <div className="grid-3">
              {visibleReviews.map((t) => (
                <article className="testimonial-card" key={t.id}>
                  <div className="stars-row" aria-label={`${t.rating || 5} out of 5 stars`}>
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <StarIcon key={i} size={15} />
                    ))}
                  </div>
                  <p style={{ margin: 0, color: "var(--charcoal)", fontSize: "0.93rem" }}>“{t.text}”</p>
                  <div className="reviewer-row">
                    <span className="avatar-circle">{t.initials || t.author?.slice(0, 2).toUpperCase()}</span>
                    <div>
                      <strong style={{ display: "block", fontSize: "0.9rem", color: "var(--ink)" }}>{t.author}</strong>
                      <span className="muted" style={{ fontSize: "0.76rem" }}>
                        {[t.trip_label, t.location].filter(Boolean).join(" · ") || "Verified SRG Traveller"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="trust-journey-card">
              <div className="trust-journey-head">
                <span className="tj-dot" aria-hidden="true" />
                <strong>A Journey Built on Trust | SRG Holidays Pvt. Ltd.</strong>
              </div>
              <div className="trust-journey-stage">
                <div>
                  <span className="tj-stage-label">STAGE 03 · INTERSTATE ROUTES</span>
                  <h3>Connecting Cities &amp; Highways</h3>
                  <p className="muted" style={{ margin: 0 }}>
                    Expanded smoothly across state borders with dependable outstation and highway rides.
                  </p>
                </div>
                <Link className="btn ghost sm" to="/about">Read Our Story →</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. Plan Your Trip Enquiry Section */}
      <section className="block" id="plan-your-trip">
        <div className="wrap">
          <div className="expert-card" style={{ padding: 0, border: "none", boxShadow: "none" }}>
            <EnquiryForm />
          </div>

          <div className="quick-contact-row">
            <a className="qc-card" href={COMPANY_INFO.phoneHref}>
              <div className="qc-icon" style={{ background: "var(--navy)" }}><PhoneIcon size={18} /></div>
              <div>
                <strong>24×7 Call Desk</strong>
                <span>{COMPANY_INFO.phone}</span>
              </div>
            </a>
            <a className="qc-card" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer">
              <div className="qc-icon" style={{ background: "var(--whatsapp)" }}><WhatsAppIcon size={19} /></div>
              <div>
                <strong>WhatsApp Instant Quote</strong>
                <span>Chat with Jaipur Desk →</span>
              </div>
            </a>
            <a className="qc-card" href={`mailto:${COMPANY_INFO.email}`}>
              <div className="qc-icon" style={{ background: "var(--orange)" }}><MailIcon size={18} /></div>
              <div>
                <strong>Email Support</strong>
                <span>{COMPANY_INFO.email}</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 10. SRG Travel Blog Preview */}
      <section className="block ivory">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Travel Guides &amp; Tips</p>
              <h2>SRG Travel Blog</h2>
              <p className="sec-sub">Route guides, Rajasthan itineraries, Char Dham vehicle advice, and highway tips.</p>
            </div>
            <Link className="btn sm" to="/blog">View All Stories →</Link>
          </div>

          <div className="grid-3">
            {(blogsRes.items || []).slice(0, 3).map((post) => (
              <article className="card" key={post.slug}>
                <div className="photo-box">
                  <img src={post.image_url || "/images/dest-jaipur.jpg"} alt={post.title} loading="lazy" />
                  <span className="photo-tag">{post.category}</span>
                </div>
                <div className="card-body">
                  <span className="muted" style={{ fontSize: "0.76rem" }}>
                    {post.published_label} · {post.read_time}
                  </span>
                  <h3>
                    <Link to={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="card-foot">
                    <Link className="text-link" to={`/blog/${post.slug}`}>Read Article →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Homepage FAQs */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">Questions &amp; Answers</p>
            <h2>Frequently Asked Questions</h2>
            <p className="sec-sub">Everything you need to know about bookings, vehicles, airport pickups, and tour packages.</p>
          </div>

          <FaqList limit={8} />

          <div style={{ textAlign: "center", marginTop: "1.75rem" }}>
            <Link className="btn ghost" to="/faqs">View All FAQs by Topic →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
