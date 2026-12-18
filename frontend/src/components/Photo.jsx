import { getDestinationImage } from "../lib/media.js";

export default function Photo({ src, alt, name, credit, slug, state, tag }) {
  const resolvedSrc = src || getDestinationImage({ slug, state, name });
  return (
    <div>
      <div className="photo-box">
        <img src={resolvedSrc} alt={alt || name} loading="lazy" />
        {(tag || state) && <span className="photo-tag">{tag || state}</span>}
      </div>
      {credit && <p className="credit">Photo: {credit}</p>}
    </div>
  );
}
