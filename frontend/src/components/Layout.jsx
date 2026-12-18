import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BrandMark,
  ClockIcon,
  FooterSkyline,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "./Icons.jsx";
import {
  COMPANY_INFO,
  FEATURED_CAB_ROUTES,
  NAV_AIRPORTS,
  OTHER_CAB_REGIONS,
  PACKAGE_DROPDOWN_REGIONS,
  RAJASTHAN_CAB_CITIES,
} from "../data/srgCatalog.js";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState("");
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setMobileAccordion("");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onDocClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    function onEsc(e) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <div className="top-bar">
        <div className="wrap top-bar-inner">
          <div className="top-bar-left">
            <span>CIN: {COMPANY_INFO.cin}</span>
            <span className="dot-sep">·</span>
            <span>Jaipur Head Office · Pan-India Network</span>
          </div>
          <div className="top-bar-right">
            <Link to="/corporate-travel">Corporate Travel</Link>
            <Link to="/wedding-transportation">Wedding Fleet</Link>
            <Link to="/faqs">FAQs</Link>
          </div>
        </div>
      </div>

      <header className="site-header" ref={navRef}>
        <div className="wrap nav">
          <Link className="brand" to="/">
            <BrandMark size={40} />
            <span className="brand-text">
              <span className="brand-name">SRG Holidays</span>
              <span className="brand-sub">Pvt. Ltd. · Incredible India</span>
            </span>
          </Link>

          <nav className={`nav-menu ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
            <div className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </div>

            {/* Cabs Mega Menu */}
            <div
              className="nav-item"
              onMouseEnter={() => window.innerWidth > 960 && setOpenDropdown("cabs")}
              onMouseLeave={() => window.innerWidth > 960 && setOpenDropdown(null)}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openDropdown === "cabs"}
                onClick={() => toggleDropdown("cabs")}
              >
                Cabs <span className="caret">▾</span>
              </button>
              {openDropdown === "cabs" && (
                <div className="mega-panel cabs-mega">
                  <div>
                    <p className="mega-cities-head">Rajasthan Cab Services</p>
                    <div className="mega-cities-grid">
                      {RAJASTHAN_CAB_CITIES.map((c) => (
                        <Link key={c.slug} className="mega-city-link" to={`/cabs/${c.slug}`}>
                          <span>{c.name}</span>
                          <span>→</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mega-cities-head">Other Indian Regions</p>
                    <div className="mega-cities-grid">
                      {OTHER_CAB_REGIONS.map((r) => (
                        <Link key={r.name} className="mega-city-link" to={`/cabs/${r.slug}`}>
                          <span>{r.name}</span>
                          <span>→</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mega-sidebar">
                    <p className="mega-cities-head">Popular Routes &amp; Services</p>
                    <div className="mega-quick-links">
                      {FEATURED_CAB_ROUTES.slice(0, 5).map((rt) => (
                        <Link key={rt.slug} to={`/routes/${rt.slug}`} className="mega-route-link">
                          {rt.label} →
                        </Link>
                      ))}
                    </div>
                    <div className="mega-footer-actions">
                      <Link className="btn sm navy" to="/cabs">All Cab Services</Link>
                      <Link className="btn sm ghost" to="/fleet">View Fleet</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Tour Packages Dropdown */}
            <div
              className="nav-item"
              onMouseEnter={() => window.innerWidth > 960 && setOpenDropdown("packages")}
              onMouseLeave={() => window.innerWidth > 960 && setOpenDropdown(null)}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openDropdown === "packages"}
                onClick={() => toggleDropdown("packages")}
              >
                Tour Packages <span className="caret">▾</span>
              </button>
              {openDropdown === "packages" && (
                <div className="mega-panel packages-mega">
                  <p className="mega-cities-head">Explore Holiday Packages by State</p>
                  <div className="mega-list">
                    {PACKAGE_DROPDOWN_REGIONS.map((r) => (
                      <Link
                        key={r.name}
                        className="mega-city-link"
                        to={`/packages?category=${encodeURIComponent(r.category)}`}
                      >
                        <span>{r.name}</span>
                        <span>→</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mega-sub-pills">
                    <Link to="/packages?category=Char+Dham+Yatra" className="quick-tag">Char Dham Yatra</Link>
                    <Link to="/packages?category=Golden+Temple" className="quick-tag">Golden Temple</Link>
                    <Link to="/packages?category=Honeymoon+Packages" className="quick-tag">Honeymoon</Link>
                    <Link to="/packages?category=Family+Holidays" className="quick-tag">Family Holidays</Link>
                  </div>
                  <div className="mega-panel-foot">
                    <Link className="text-link" to="/packages">Browse All Tour Packages →</Link>
                    <Link className="text-link" to="/destinations">Explore 40+ Destinations →</Link>
                  </div>
                </div>
              )}
            </div>

            {/* Airport Transfers Dropdown */}
            <div
              className="nav-item"
              onMouseEnter={() => window.innerWidth > 960 && setOpenDropdown("airports")}
              onMouseLeave={() => window.innerWidth > 960 && setOpenDropdown(null)}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openDropdown === "airports"}
                onClick={() => toggleDropdown("airports")}
              >
                Airport Transfers <span className="caret">▾</span>
              </button>
              {openDropdown === "airports" && (
                <div className="mega-panel packages-mega">
                  <p className="mega-cities-head">24×7 Airport Pickups &amp; Drops</p>
                  <div className="mega-list">
                    {NAV_AIRPORTS.map((a) => (
                      <Link
                        key={a.name}
                        className="mega-city-link"
                        to={`/airport-transfers?airport=${encodeURIComponent(a.name)}`}
                      >
                        <span>{a.name}</span>
                        <span className="iata-badge">{a.code}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mega-panel-foot">
                    <Link className="text-link" to="/airport-transfers">All Airport Transfers →</Link>
                    <Link className="text-link" to="/book?kind=airport">Book Pickup Now →</Link>
                  </div>
                </div>
              )}
            </div>

            <div className="nav-item">
              <NavLink className="nav-link" to="/blog">Blog</NavLink>
            </div>
            <div className="nav-item">
              <NavLink className="nav-link" to="/about">About Us</NavLink>
            </div>
            <div className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
            </div>

            {/* Mobile drawer extras */}
            <div className="mobile-drawer-cta">
              <a className="btn orange" href={COMPANY_INFO.phoneHref}>
                <PhoneIcon size={15} /> Call Now ({COMPANY_INFO.phone})
              </a>
              <a className="btn whatsapp" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={16} /> Chat on WhatsApp
              </a>
            </div>
          </nav>

          <div className="nav-actions">
            <a className="btn sm orange nav-call-btn" href={COMPANY_INFO.phoneHref}>
              <PhoneIcon size={14} /> Call Now
            </a>
            <a
              className="btn sm whatsapp nav-wa-btn"
              href={COMPANY_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp SRG Holidays"
            >
              <WhatsAppIcon size={15} /> WhatsApp
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? "✕ Close" : "☰ Menu"}
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-trust">
          <div className="wrap footer-trust-grid">
            <div className="footer-trust-item">
              <div className="footer-trust-icon"><ShieldCheckIcon size={18} /></div>
              <div>
                <strong>Transparent Pricing</strong>
                <span>Pre-confirmed fares &amp; zero surprises</span>
              </div>
            </div>
            <div className="footer-trust-item">
              <div className="footer-trust-icon"><MapPinIcon size={18} /></div>
              <div>
                <strong>Nationwide Network</strong>
                <span>40+ Destinations &amp; Major Airports</span>
              </div>
            </div>
            <div className="footer-trust-item">
              <div className="footer-trust-icon"><ClockIcon size={18} /></div>
              <div>
                <strong>24×7 Travel Support</strong>
                <span>Direct Jaipur desk on Call &amp; WhatsApp</span>
              </div>
            </div>
            <div className="footer-trust-item">
              <div className="footer-trust-icon"><ShieldCheckIcon size={18} /></div>
              <div>
                <strong>MCA &amp; MSME Registered</strong>
                <span>CIN: {COMPANY_INFO.cin}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap footer-main">
          <div className="footer-brand-bar">
            <div className="footer-brand-col">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <BrandMark size={42} />
                <div>
                  <strong style={{ color: "#FFFFFF", fontSize: "1.15rem", display: "block" }}>SRG Holidays Pvt. Ltd.</strong>
                  <span style={{ color: "#FDBA74", fontSize: "0.78rem", fontWeight: 600 }}>Your Trusted Travel Partner Across India</span>
                </div>
              </div>
              <p className="footer-desc">
                Headquartered in Jaipur, Rajasthan, SRG Holidays Pvt. Ltd. delivers verified chauffeur-driven cabs, airport transfers, corporate &amp; wedding fleets, and custom Indian holidays.
              </p>
              <div className="footer-socials">
                <a href={COMPANY_INFO.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
                <a href={COMPANY_INFO.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
                <a href={COMPANY_INFO.social.twitter} target="_blank" rel="noreferrer" aria-label="X Twitter">X</a>
                <a href={COMPANY_INFO.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a>
              </div>
            </div>

            <div className="footer-grid">
              <div>
                <h4>Company</h4>
                <div className="footer-links">
                  <Link to="/about">About Us</Link>
                  <Link to="/why-srg">Why Choose SRG</Link>
                  <Link to="/careers">Careers</Link>
                  <Link to="/testimonials">Testimonials</Link>
                  <Link to="/blog">Travel Blog</Link>
                  <Link to="/faqs">FAQs</Link>
                </div>
              </div>

              <div>
                <h4>Services</h4>
                <div className="footer-links">
                  <Link to="/cabs">Cab Services</Link>
                  <Link to="/packages">Tour Packages</Link>
                  <Link to="/airport-transfers">Airport Transfers</Link>
                  <Link to="/wedding-transportation">Wedding Cars</Link>
                  <Link to="/corporate-travel">Corporate Travel</Link>
                  <Link to="/cabs/jaipur">Local Cab Rental</Link>
                  <Link to="/fleet">Our Fleet</Link>
                </div>
              </div>

              <div>
                <h4>Popular Destinations</h4>
                <div className="footer-links">
                  <Link to="/destinations/jaipur">Jaipur</Link>
                  <Link to="/destinations/udaipur">Udaipur</Link>
                  <Link to="/destinations/jaisalmer">Jaisalmer</Link>
                  <Link to="/destinations/agra">Agra</Link>
                  <Link to="/destinations/delhi">Delhi</Link>
                  <Link to="/destinations/kashmir">Kashmir</Link>
                  <Link to="/destinations/goa">Goa</Link>
                  <Link to="/destinations/manali">Manali</Link>
                </div>
              </div>

              <div>
                <h4>Policies &amp; Contact</h4>
                <div className="footer-links">
                  <Link to="/privacy">Privacy Policy</Link>
                  <Link to="/refunds">Refund Policy</Link>
                  <Link to="/payment-policy">Payment Policy</Link>
                  <Link to="/terms">Terms &amp; Conditions</Link>
                  <Link to="/disclaimer">Disclaimer</Link>
                  <Link to="/beware-of-frauds">Beware of Frauds</Link>
                  <Link to="/sitemap">Sitemap</Link>
                </div>
                <div className="footer-contact-mini">
                  <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                  <a href={COMPANY_INFO.altPhoneHref}>{COMPANY_INFO.altPhone}</a>
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                  <span>{COMPANY_INFO.address}</span>
                  <a href={COMPANY_INFO.razorpayUrl} target="_blank" rel="noreferrer" className="pay-pill">
                    Official Razorpay Payment Desk ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <FooterSkyline />

        <div className="footer-bottom">
          <div className="wrap footer-bottom-inner">
            <span>SRG Holidays Pvt. Ltd. · CIN: {COMPANY_INFO.cin} · Udyam: {COMPANY_INFO.udyam}</span>
            <span>Copyright © {new Date().getFullYear()} SRG Holidays Pvt. Ltd. | All Rights Reserved.</span>
          </div>
        </div>
      </footer>

      <div className="fab-stack">
        <a className="fab-btn wa" href={COMPANY_INFO.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <WhatsAppIcon size={24} />
        </a>
        <a className="fab-btn call" href={COMPANY_INFO.phoneHref} aria-label="Call SRG Holidays">
          <PhoneIcon size={20} />
        </a>
      </div>
    </>
  );
}
