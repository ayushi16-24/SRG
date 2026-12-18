import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useItem, useList } from "../useList.js";
import ListState from "../components/ListState.jsx";

export function BlogList() {
  const { items, error } = useList("/api/blogs/");
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = useMemo(() => {
    if (!items) return ["All"];
    const set = new Set(items.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (selectedCat !== "All" && p.category !== selectedCat) return false;
      if (q && !`${p.title} ${p.category} ${p.excerpt}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, query, selectedCat]);

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">SRG Travel Journal</p>
          <h1>Travel Guides, Route Tips &amp; Indian Experiences</h1>
          <p>
            Destination guides, Rajasthan itineraries, Char Dham vehicle advice, distance planning, and road trip insights from our Jaipur travel desk.
          </p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap">
          <div className="filter-bar">
            <div className="chips" role="group" aria-label="Blog categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${selectedCat === cat ? "active" : ""}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search guides, routes, tips..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search blog articles"
            />
          </div>

          <ListState items={items} error={error} emptyText="Travel articles are being updated.">
            <div className="blog-layout">
              <div>
                {filtered.length === 0 ? (
                  <div className="notice orange">No blog articles found for “{query}”. Try Jaipur, Char Dham, or Kashmir.</div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.25rem" }}>
                    {filtered.map((post) => (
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
                            <Link className="text-link" to={`/blog/${post.slug}`}>Read Full Guide →</Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              <aside style={{ display: "grid", gap: "1.25rem" }}>
                <div className="sidebar-card">
                  <h3 style={{ marginBottom: "0.85rem" }}>Popular Stories</h3>
                  <div style={{ display: "grid", gap: "0.85rem" }}>
                    {(items || []).slice(0, 6).map((p) => (
                      <Link
                        key={p.slug}
                        to={`/blog/${p.slug}`}
                        style={{ display: "flex", gap: "0.75rem", alignItems: "center", textDecoration: "none" }}
                      >
                        <img
                          src={p.image_url || "/images/dest-jaipur.jpg"}
                          alt=""
                          style={{ width: 68, height: 48, borderRadius: 8, objectFit: "cover", flexShrink: 0 }}
                        />
                        <div>
                          <strong style={{ display: "block", fontSize: "0.84rem", lineHeight: 1.3 }}>{p.title}</strong>
                          <span className="muted" style={{ fontSize: "0.74rem" }}>{p.category} · {p.read_time}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="sidebar-card" style={{ background: "var(--navy)", color: "#FFFFFF" }}>
                  <h3 style={{ color: "#FFFFFF", marginBottom: "0.45rem" }}>Need a Custom Itinerary?</h3>
                  <p style={{ color: "#CBD5E1", fontSize: "0.86rem", marginBottom: "1rem" }}>
                    Tell our Jaipur experts your dates and we&apos;ll send a tailored route and vehicle quote.
                  </p>
                  <Link className="btn sm orange" to="/book?kind=tour">Plan Your Trip →</Link>
                </div>
              </aside>
            </div>
          </ListState>
        </div>
      </section>
    </>
  );
}

export function BlogDetail() {
  const { slug } = useParams();
  const { item: post, error } = useItem(`/api/blogs/${slug}/`);
  const allBlogs = useList("/api/blogs/");

  if (error) {
    return (
      <section className="block">
        <div className="wrap">
          <div className="notice orange">
            Article not found. <Link to="/blog" className="text-link">Back to Blog →</Link>
          </div>
        </div>
      </section>
    );
  }

  if (!post) {
    return <section className="block"><div className="wrap"><p className="muted">Loading article…</p></div></section>;
  }

  const related = (allBlogs.items || []).filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">{post.category} · {post.read_time}</p>
          <h1>{post.title}</h1>
          <p>Published {post.published_label} by {post.author}</p>
        </div>
      </section>

      <section className="block ivory">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <img
              src={post.image_url || "/images/dest-jaipur.jpg"}
              alt={post.title}
              style={{ width: "100%", maxHeight: 440, objectFit: "cover" }}
            />
          </div>

          <div className="form-card" style={{ display: "grid", gap: "1.1rem" }}>
            {post.paragraphs?.map((para, i) => (
              <p key={i} style={{ margin: 0, color: "var(--charcoal)", fontSize: "1.02rem", lineHeight: 1.8 }}>{para}</p>
            ))}

            <div style={{ marginTop: "0.75rem", paddingTop: "1rem", borderTop: "1px solid var(--border)", display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <Link className="btn orange" to={`/book?kind=tour&note=${encodeURIComponent("Blog enquiry: " + post.title)}`}>
                Plan This Trip with SRG →
              </Link>
              <Link className="btn ghost" to="/blog">← Back to All Stories</Link>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: "2.5rem" }}>
              <h2 style={{ marginBottom: "1.15rem" }}>Related Travel Guides</h2>
              <div className="grid-3">
                {related.map((r) => (
                  <article className="card" key={r.slug}>
                    <div className="photo-box">
                      <img src={r.image_url || "/images/dest-jaipur.jpg"} alt={r.title} loading="lazy" />
                      <span className="photo-tag">{r.category}</span>
                    </div>
                    <div className="card-body">
                      <span className="muted" style={{ fontSize: "0.74rem" }}>{r.read_time}</span>
                      <h3 style={{ fontSize: "0.98rem" }}>{r.title}</h3>
                      <div className="card-foot">
                        <Link className="text-link" to={`/blog/${r.slug}`}>Read Story →</Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
