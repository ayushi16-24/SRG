export default function ListState({ items, error, emptyText, children }) {
  if (error) return <p className="err">We could not load this right now. Please call +91 96492 74278.</p>;
  if (items === null) return <p>Loading…</p>;
  if (items.length === 0) return <p className="notice">{emptyText}</p>;
  return children;
}
