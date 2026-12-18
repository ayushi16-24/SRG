import { useList } from "../useList.js";
import ListState from "../components/ListState.jsx";

// Shared shell for list pages: heading, then a responsive grid of items.
export default function ListPage({ eyebrow, title, intro, path, emptyText, renderItem }) {
  const { items, error } = useList(path);
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </section>
      <section className="block" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <ListState items={items} error={error} emptyText={emptyText}>
            <div className="grid">{items?.map(renderItem)}</div>
          </ListState>
        </div>
      </section>
    </>
  );
}
