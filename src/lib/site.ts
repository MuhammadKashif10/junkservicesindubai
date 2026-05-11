import furniture from "@/assets/furniture.jpg";
import appliance from "@/assets/appliance.jpg";
import garbage from "@/assets/garbage.jpg";
import garden from "@/assets/garden.jpg";
import clearance from "@/assets/clearance.jpg";
import mattress from "@/assets/mattress.jpg";
import electronics from "@/assets/electronics.jpg";
import hero from "@/assets/hero.jpg";

export const SITE = {
  name: "Junk Services Dubai",
  domain: "junkservicesindubai.com",
  url: "https://junkservicesindubai.com",
  phone: "+971568050326",
  phoneDisplay: "+971 56 805 0326",
  whatsapp: "971568050326",
  email: "info@junkservicesindubai.com",
  address: "Dubai, United Arab Emirates",
  tagline:
    "Professional junk removal dubai services. Fast, affordable & same-day garbage removal, furniture disposal, waste collection, and junk pickup across all Dubai areas.",
};

export const waLink = (msg = "Hi! I'd like a free quote for junk removal in Dubai.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const telLink = `tel:${SITE.phone}`;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
};

export const SERVICES: Service[] = [
  { slug: "junk-removal-dubai", title: "Junk Removal Dubai", short: "Professional junk removal dubai for homes & offices.", description: "Top-rated junk removal dubai services. We haul away any unwanted items, providing the most reliable junk pickup dubai residents trust.", image: hero },
  { slug: "garbage-removal-dubai", title: "Garbage Removal Dubai", short: "Reliable garbage removal service dubai.", description: "Looking for garbage removal dubai? We provide fast and efficient garbage removal service dubai for residential and commercial properties.", image: garbage },
  { slug: "furniture-removal-dubai", title: "Furniture Removal Dubai", short: "Fast furniture removal dubai and disposal.", description: "Professional furniture removal dubai. We handle old sofas, beds, and heavy items with our expert furniture removal dubai team.", image: furniture },
  { slug: "appliance-disposal-dubai", title: "Appliance Disposal Dubai", short: "Fridge, washer & appliance disposal dubai.", description: "Eco-friendly appliance disposal dubai. We pick up and recycle old appliances, offering the best appliance disposal dubai has to offer.", image: appliance },
  { slug: "waste-removal-dubai", title: "Waste Removal Dubai", short: "Complete waste removal dubai solutions.", description: "Reliable waste removal dubai and waste collection dubai services. We manage all types of rubbish removal dubai and trash removal dubai.", image: garbage },
  { slug: "office-clearance-dubai", title: "Office Clearance Dubai", short: "Efficient office clearance dubai & e-waste disposal.", description: "Professional office clearance dubai for businesses. We handle junk hauling dubai and general junk collection dubai for workspaces.", image: clearance },
  { slug: "garden-waste-removal-dubai", title: "Garden Waste Removal Dubai", short: "Green garden waste removal dubai.", description: "Fast garden waste removal dubai. We clear branches, leaves, and debris, providing expert garden waste removal dubai services.", image: garden },
  { slug: "house-clearance-dubai", title: "House & Villa Clearance", short: "Full villa clearance dubai & house clearouts.", description: "Specialized villa clearance dubai and house clearance dubai. Our team handles large-scale junk collection dubai with ease.", image: clearance },
  { slug: "same-day-junk-removal-dubai", title: "Same Day Junk Removal", short: "Express same day junk removal dubai.", description: "Need same day junk removal dubai? Our crews are ready for urgent junk pickup dubai and immediate rubbish removal dubai.", image: hero },
];

export const AREAS = [
  "Dubai Marina", "Palm Jumeirah", "Downtown Dubai", "JVC", "Business Bay",
  "Al Barsha", "Deira", "Jumeirah", "Arabian Ranches", "Silicon Oasis",
  "Al Quoz", "Mirdif", "International City", "Motor City", "Sports City", "Discovery Gardens",
];

export const FAQS = [
  { q: "How much does junk removal dubai cost?", a: "Pricing for junk removal dubai depends on volume. Most single-item junk pickup dubai starts from AED 150. For a precise waste removal dubai quote, send us a photo on WhatsApp." },
  { q: "Do you offer same day junk removal dubai?", a: "Yes! We specialize in same day junk removal dubai. If you're searching for junk removal near me, we can often have a crew at your door within hours." },
  { q: "What types of junk collection dubai do you provide?", a: "We offer general junk collection dubai, including furniture removal dubai, appliance disposal dubai, and office clearance dubai across all areas." },
  { q: "Are you a licensed garbage removal service dubai?", a: "Yes, we are a professional garbage removal service dubai. we ensure all waste collection dubai and rubbish removal dubai is handled according to local regulations." },
  { q: "Where can I find junk removal near me in Dubai?", a: "We serve all major areas. Whether you need junk removal dubai in Marina, Downtown, or JVC, our junk hauling dubai teams are always nearby." },
];
