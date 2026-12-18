export async function post(path, payload) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const first = Object.values(data).flat()[0];
    throw new Error(typeof first === "string" ? first : "We could not send your details. Please call us.");
  }
  return data;
}

export const submitEnquiry = (payload) => post("/api/enquiries/", payload);
export const submitContact = (payload) => post("/api/contact/", payload);
