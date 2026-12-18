import { useEffect, useState } from "react";

export function useList(path) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    fetch(path)
      .then((r) => {
        if (!r.ok) throw new Error("request failed");
        return r.json();
      })
      .then((data) => live && setItems(Array.isArray(data) ? data : []))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [path]);
  return { items, error };
}

export function useItem(path) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    setItem(null);
    setError(false);
    fetch(path)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data) => live && setItem(data))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [path]);
  return { item, error };
}
