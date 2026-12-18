const DESTINATION_BY_SLUG = {
  rajasthan: "/images/dest-jaipur.jpg",
  jaipur: "/images/dest-jaipur.jpg",
  "jal-mahal": "/images/dest-jal-mahal.jpg",
  jodhpur: "/images/dest-jodhpur.jpg",
  jaisalmer: "/images/hero-jaisalmer.jpg",
  bikaner: "/images/dest-jodhpur.jpg",
  ajmer: "/images/dest-pushkar.jpg",
  pushkar: "/images/dest-pushkar.jpg",
  kota: "/images/dest-jaipur.jpg",
  "khatu-shyam": "/images/dest-pushkar.jpg",
  udaipur: "/images/dest-udaipur.jpg",
  "mount-abu": "/images/dest-udaipur.jpg",
  agra: "/images/dest-agra.jpg",
  delhi: "/images/hero-delhi.jpg",
  "uttar-pradesh": "/images/dest-ayodhya.jpg",
  lucknow: "/images/dest-agra.jpg",
  chandigarh: "/images/dest-amritsar.jpg",
  haryana: "/images/hero-delhi.jpg",
  amritsar: "/images/dest-amritsar.jpg",
  "madhya-pradesh": "/images/dest-udaipur.jpg",
  indore: "/images/dest-udaipur.jpg",
  varanasi: "/images/dest-varanasi.jpg",
  ayodhya: "/images/dest-ayodhya.jpg",
  haridwar: "/images/dest-varanasi.jpg",
  rishikesh: "/images/dest-himalayas.jpg",
  dehradun: "/images/dest-himalayas.jpg",
  uttarakhand: "/images/dest-kedarnath.jpg",
  "char-dham": "/images/dest-kedarnath.jpg",
  kedarnath: "/images/dest-kedarnath.jpg",
  badrinath: "/images/hero-sunset.jpg",
  manali: "/images/dest-himalayas.jpg",
  shimla: "/images/dest-himalayas.jpg",
  himachal: "/images/hero-sunset.jpg",
  kashmir: "/images/dest-kashmir.jpg",
  "tulip-garden": "/images/dest-kashmir.jpg",
  goa: "/images/dest-goa.jpg",
  mumbai: "/images/dest-goa.jpg",
  gujarat: "/images/dest-pushkar.jpg",
  dwarka: "/images/dest-pushkar.jpg",
  ahmedabad: "/images/dest-jaipur.jpg",
  kerala: "/images/dest-kerala.jpg",
  "leh-ladakh": "/images/dest-ladakh.jpg",
  meghalaya: "/images/dest-meghalaya.jpg",
  andaman: "/images/dest-andaman.jpg",
  bengaluru: "/images/dest-kerala.jpg",
  hyderabad: "/images/dest-jodhpur.jpg",
};

const DESTINATION_BY_STATE = {
  Rajasthan: "/images/dest-jaipur.jpg",
  Uttarakhand: "/images/dest-kedarnath.jpg",
  "Himachal Pradesh": "/images/dest-himalayas.jpg",
  "Jammu & Kashmir": "/images/dest-kashmir.jpg",
  Ladakh: "/images/dest-ladakh.jpg",
  "Uttar Pradesh": "/images/dest-agra.jpg",
  Delhi: "/images/hero-delhi.jpg",
  Goa: "/images/dest-goa.jpg",
  Kerala: "/images/dest-kerala.jpg",
  Meghalaya: "/images/dest-meghalaya.jpg",
  "Andaman & Nicobar": "/images/dest-andaman.jpg",
  Maharashtra: "/images/dest-goa.jpg",
  Punjab: "/images/dest-amritsar.jpg",
};

export function getDestinationImage(destination) {
  if (!destination) return "/images/dest-jaipur.jpg";
  if (destination.photo_url) return destination.photo_url;
  if (destination.image_url) return destination.image_url;
  if (destination.image_path) return destination.image_path;
  if (destination.slug && DESTINATION_BY_SLUG[destination.slug]) {
    return DESTINATION_BY_SLUG[destination.slug];
  }
  if (destination.state && DESTINATION_BY_STATE[destination.state]) {
    return DESTINATION_BY_STATE[destination.state];
  }
  return "/images/dest-jaipur.jpg";
}

export function getVehicleImage(vehicle) {
  if (vehicle?.image_url) return vehicle.image_url;
  if (vehicle?.image_path) return vehicle.image_path;
  const text = `${vehicle?.name || ""} ${vehicle?.category || ""}`.toLowerCase();
  if (text.includes("bus") || text.includes("coach")) return "/images/fleet-bus.jpg";
  if (text.includes("luxury") || text.includes("wedding")) return "/images/fleet-luxury.jpg";
  if (text.includes("tempo") || text.includes("urbania")) return "/images/fleet-traveller.jpg";
  if (text.includes("suv") || text.includes("innova") || text.includes("ertiga") || text.includes("muv")) {
    return "/images/fleet-suv.jpg";
  }
  return "/images/fleet-sedan.jpg";
}

export function getRegionForState(state = "") {
  if (state === "Rajasthan") return "Rajasthan";
  if (["Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir", "Ladakh"].includes(state)) {
    return "Himalayas & Hills";
  }
  if (["Delhi", "Uttar Pradesh", "Punjab", "Chandigarh", "Haryana", "Madhya Pradesh"].includes(state)) {
    return "North & Heritage";
  }
  return "West & South";
}
