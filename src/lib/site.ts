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
    "Fast, affordable & same-day junk removal across Dubai — furniture, appliances, garbage, garden waste & full house clearance.",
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
  { slug: "junk-removal-dubai", title: "Junk Removal Dubai", short: "Same-day removal of any junk from homes, villas & offices.", description: "Professional junk removal across Dubai. We haul away anything you no longer need — quickly, safely and affordably.", image: hero },
  { slug: "furniture-removal-dubai", title: "Furniture Removal Dubai", short: "Sofas, beds, wardrobes, dining sets — gone today.", description: "Old or broken furniture pickup and disposal. We do all the heavy lifting and leave your space spotless.", image: furniture },
  { slug: "appliance-removal-dubai", title: "Appliance Removal Dubai", short: "Fridges, washers, ovens & ACs removed responsibly.", description: "Safe disposal of large household appliances with eco-friendly recycling wherever possible.", image: appliance },
  { slug: "garbage-removal-dubai", title: "Garbage Removal Dubai", short: "Reliable garbage pickup for homes and businesses.", description: "Scheduled or on-demand garbage removal across all Dubai areas with friendly uniformed crews.", image: garbage },
  { slug: "waste-collection-dubai", title: "Waste Collection Dubai", short: "Bulk waste collection for residential & commercial sites.", description: "Efficient waste collection service tailored to your volume and frequency needs.", image: garbage },
  { slug: "garden-waste-removal-dubai", title: "Garden Waste Removal Dubai", short: "Branches, leaves, palm fronds & grass cuttings.", description: "Garden cleanups and green waste removal from villas, compounds and landscaped properties.", image: garden },
  { slug: "house-clearance-dubai", title: "House Clearance Dubai", short: "Complete apartment & house clearouts, end-to-end.", description: "Moving out or downsizing? We empty entire homes and leave them broom-clean.", image: clearance },
  { slug: "villa-clearance-dubai", title: "Villa Clearance Dubai", short: "Full villa clearance with discreet, professional crews.", description: "Comprehensive villa clearance services for owners, agents and property managers across Dubai.", image: clearance },
  { slug: "mattress-removal-dubai", title: "Mattress Removal Dubai", short: "Old mattresses removed and disposed of properly.", description: "Hassle-free mattress and bedding pickup with same-day availability.", image: mattress },
  { slug: "electronics-disposal-dubai", title: "Electronics Disposal Dubai", short: "TVs, monitors, PCs & e-waste recycled responsibly.", description: "Eco-friendly e-waste disposal handled by trained crews following Dubai regulations.", image: electronics },
  { slug: "bulky-item-removal-dubai", title: "Bulky Item Removal Dubai", short: "Heavy or oversized items? No problem.", description: "From treadmills to garden sheds, we remove bulky items with the right equipment.", image: furniture },
  { slug: "home-cleanout-dubai", title: "Home Cleanout Dubai", short: "Declutter top to bottom in a single visit.", description: "Total home cleanouts that leave you with more space and zero stress.", image: clearance },
  { slug: "same-day-junk-removal-dubai", title: "Same Day Junk Removal Dubai", short: "Book today, gone today — across all Dubai areas.", description: "Need it gone now? Our same-day teams are on standby 7 days a week.", image: hero },
];

export const AREAS = [
  "Dubai Marina", "Palm Jumeirah", "Downtown Dubai", "JVC", "Business Bay",
  "Al Barsha", "Deira", "Jumeirah", "Arabian Ranches", "Silicon Oasis",
  "Al Quoz", "Mirdif", "International City", "Motor City", "Sports City", "Discovery Gardens",
];

export const FAQS = [
  { q: "How much does junk removal cost in Dubai?", a: "Pricing depends on volume and item type. Most single-item pickups start from AED 150 and full home clearances are quoted on-site. Send us a photo on WhatsApp for an instant free quote." },
  { q: "Do you offer same-day junk pickup?", a: "Yes. We offer same-day junk removal across Dubai 7 days a week, subject to crew availability. Book before 4pm for the best chance of same-day service." },
  { q: "What items do you remove?", a: "We remove furniture, mattresses, appliances, electronics, garden waste, garbage bags, packaging, and almost anything non-hazardous. Just ask." },
  { q: "Do you remove furniture and appliances?", a: "Absolutely — these are our most-requested services. Our crews handle disassembly, lifting and disposal." },
  { q: "Which areas in Dubai do you cover?", a: "We serve all of Dubai including Marina, Downtown, JVC, Business Bay, Palm Jumeirah, Al Barsha, Arabian Ranches and more." },
];
