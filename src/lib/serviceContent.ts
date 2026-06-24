import type { ContentBlock, CTAContent, FAQ, LinkRef } from "./site";

// Approved, verbatim gold-standard content for service spokes. Authored copy
// only — no rendering logic here. Merged into SERVICES in ./site.ts.
type ServiceContent = {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  body: ContentBlock[];
  cta: CTAContent;
  relatedAreas: LinkRef[];
  faqs: FAQ[];
};

// ─── Furniture Removal Dubai (gold-standard benchmark) ───────────────────────
export const furnitureRemovalContent: ServiceContent = {
  seoTitle: "Furniture Removal Dubai | Same-Day Sofa & Bed Pickup",
  seoDescription:
    "Insured, same-day furniture removal in Dubai for sofas, beds, wardrobes and office desks. Uniformed crews lift, load and clear across homes and businesses. WhatsApp us to book a pickup.",
  intro:
    "Furniture removal in Dubai is the collection and responsible disposal of unwanted sofas, beds, mattresses, wardrobes, tables and office desks from homes, apartments, villas and workplaces. Our crews lift, carry and load every item for you — often the same day — so you never touch the heavy work. Book a Pickup on WhatsApp or Call Now to lock in a slot.",
  body: [
    { kind: "h2", text: "Why Dubai Households and Businesses Trust Us" },
    {
      kind: "p",
      spans: [
        "We are a local, fully insured junk removal company working across Dubai every day, and furniture is one of the items we handle most. Our crews are uniformed, background-checked and trained to move bulky, awkward pieces through tower lifts, narrow apartment corridors and villa staircases without scratching walls, floors or doorframes. Pricing is a flat rate agreed before we arrive, so there is never a surprise on the day. Everything we collect is sorted for reuse, donation or responsible disposal in line with Dubai Municipality waste guidance, which means your old furniture is cleared properly rather than fly-tipped. From a single armchair to a full office strip-out, you get the same careful, accountable service.",
      ],
    },
    { kind: "h2", text: "Common Reasons for Furniture Removal" },
    {
      kind: "ul",
      items: [
        "Moving home or relocating and leaving an old sofa or bed behind for the next tenant.",
        "Upgrading or redecorating a living room, bedroom or majlis and clearing the old set.",
        "End-of-tenancy handovers where an apartment or villa must be returned empty.",
        "Office moves, downsizing or fit-outs that leave desks, chairs and partitions behind.",
        "Estate and property-management clearouts between tenants or after a long-term lease.",
        "Damaged, broken or worn furniture that is no longer worth keeping or storing.",
      ],
    },
    {
      kind: "p",
      spans: [
        "If your reason isn't on the list, it almost certainly still fits — message us and we'll arrange collection.",
      ],
    },
    { kind: "h2", text: "How Furniture Removal Works" },
    {
      kind: "ol",
      items: [
        "Send us the details. Message a photo of the sofa, bed or office furniture you want gone, with your area and building.",
        "Get clear pricing. We confirm a flat, upfront price based on item size, volume and access — no hidden charges.",
        "We arrive and lift. Our crew carries every piece out for you, including from upper floors and apartments without a service lift.",
        "We load and clear. Items are loaded, the space is swept, and your furniture is taken for reuse, donation or responsible disposal.",
      ],
    },
    { kind: "h2", text: "What You Get" },
    {
      kind: "ul",
      items: [
        "Same-day furniture pickup across Dubai whenever crews are available",
        "Flat, upfront pricing with no hidden charges",
        "Insured, uniformed crews who do all the lifting and carrying",
        "Single-item collections or full-home and full-office clearouts",
        "Careful handling through lifts, stairwells and tight apartment access",
        "Responsible disposal, donation and recycling of usable pieces",
      ],
    },
    { kind: "h2", text: "Furniture We Remove" },
    {
      kind: "groups",
      items: [
        { label: "Living room", text: "sofas, sofa beds, armchairs, coffee tables, TV units, shelving and cabinets." },
        { label: "Bedroom", text: "single and king beds, mattresses, headboards, wardrobes, dressers and bedside tables." },
        { label: "Dining", text: "dining tables, chairs, sideboards and bar stools." },
        { label: "Office", text: "desks, office chairs, filing cabinets, partitions, reception and workstation furniture." },
        { label: "Outdoor", text: "garden sofas, patio sets, sun loungers and balcony furniture." },
      ],
    },
    {
      kind: "p",
      spans: ["If the piece isn't listed, message us — if it's furniture, we almost certainly take it."],
    },
    { kind: "h2", text: "Furniture Removal Across Dubai" },
    {
      kind: "p",
      spans: [
        "We cover furniture removal in every Dubai community, with crews positioned to reach both residential and commercial clients quickly.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Residential scenarios: clearing a king bed and wardrobe from a high-floor apartment in Dubai Marina, collecting a worn majlis and sofa set from a villa in Arabian Ranches, emptying a studio at end-of-tenancy in JVC, or removing balcony and patio furniture from a townhouse in Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Commercial scenarios: stripping out desks and workstations during an office move in Business Bay, clearing reception and lounge furniture from a retail unit in Downtown Dubai, or removing surplus chairs and partitions from a co-working floor on Palm Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Wherever you are in Dubai, the lift-and-carry, loading and disposal are all handled by our team.",
      ],
    },
    { kind: "h2", text: "Related Services" },
    {
      kind: "p",
      spans: [
        "Furniture is often part of a bigger clearout. If you also need white goods taken away, ask about ",
        { text: "Appliance Disposal Dubai", href: "/services/appliance-disposal-dubai" },
        ". For a full property emptied room by room, ",
        { text: "House & Villa Clearance Dubai", href: "/services/house-clearance-dubai" },
        " covers the whole job in one visit. And when everything needs to be gone today, ",
        { text: "Same-Day Junk Removal Dubai", href: "/services/same-day-junk-removal-dubai" },
        " gets a crew to you fast.",
      ],
    },
  ],
  cta: {
    heading: "Book a Furniture Pickup",
    paragraphs: [
      [
        "Ready to clear that old sofa, bed or office desk? Our Dubai crew can collect it today and take care of all the lifting, loading and responsible disposal — from a single item to a whole home or office. Send a photo and we'll confirm a flat price before we arrive.",
      ],
      [
        "WhatsApp Us a photo for fast pricing, Call Now to speak with our team, or Book a Pickup at a time that suits you. Prefer to send the details in writing? Contact Us and we'll arrange collection.",
      ],
    ],
  },
  relatedAreas: [
    { anchor: "Furniture Removal in Dubai Marina", slug: "dubai-marina" },
    { anchor: "Furniture Removal in Downtown Dubai", slug: "downtown-dubai" },
    { anchor: "Furniture Removal in Business Bay", slug: "business-bay" },
    { anchor: "Furniture Removal in JVC", slug: "jvc" },
    { anchor: "Furniture Removal in Palm Jumeirah", slug: "palm-jumeirah" },
  ],
  faqs: [
    {
      q: "Do you dismantle large furniture before removal?",
      a: "Yes. Our Dubai crews dismantle large furniture such as beds, wardrobes and modular sofas on site at no extra hassle to you. We bring our own tools, break the piece down safely, and carry it out in sections so it clears doorways, lifts and stairwells without damage.",
    },
    {
      q: "Can you remove furniture from a high-rise apartment without a service lift?",
      a: "Yes. We regularly remove furniture from Dubai high-rise apartments that have no service lift. Our crew carries items down stairwells or uses the passenger lift where building rules allow, handling the full lift-and-carry for you. Just tell us the floor and access when you book a pickup.",
    },
    {
      q: "What happens to my furniture after you collect it?",
      a: "After collection, we sort your furniture for reuse, donation or responsible disposal under Dubai Municipality waste guidance. Pieces in good condition are passed on where possible, and the rest goes to approved facilities. This keeps usable furniture out of landfill and means your old items are cleared responsibly, not just dumped.",
    },
    {
      q: "Do I need to move my furniture outside before pickup?",
      a: "No. You don't move anything. Our crew comes into your home, apartment or office, lifts each piece from wherever it stands, and carries it out for you. Leave the sofa, bed or desk exactly where it is — point, and we handle the rest from room to truck.",
    },
    {
      q: "Can you remove built-in or fixed wardrobes?",
      a: "Yes. We remove built-in and fixed wardrobes across Dubai, detaching them from the wall and clearing the panels, doors and frame. Because fixed units need unbolting, send a photo first so we confirm access and a flat price before the crew arrives to arrange collection.",
    },
  ],
};

// ─── Sofa Removal Dubai ──────────────────────────────────────────────────────
export const sofaRemovalContent: ServiceContent = {
  seoTitle: "Sofa Removal Dubai | Same-Day Couch & Recliner Pickup",
  seoDescription:
    "Same-day sofa removal in Dubai for couches, sectionals, recliners and sofa beds. Insured crews dismantle, lift and haul from any apartment or villa. WhatsApp us to book a pickup.",
  intro:
    "Sofa removal in Dubai is the pickup, hauling and responsible disposal of old couches, sectionals, recliners and sofa beds from apartments, villas and offices. Because sofas are heavy and awkward, our crews dismantle, lift and carry every piece for you — often the same day. Book a Pickup on WhatsApp or Call Now to reserve a slot.",
  body: [
    { kind: "h2", text: "Why Dubai Households and Businesses Trust Us" },
    {
      kind: "p",
      spans: [
        "Sofas are among the heaviest, most awkward items in any home, and getting one out is exactly what our crews are built for. We are a local, fully insured junk removal team that handles couches and sectionals every day across Dubai. Our uniformed crews protect door frames, lift interiors, paintwork and flooring while they maneuver a bulky three-seater out of a tight apartment or down a villa staircase. We split L-shaped sectionals into sections, detach recliner mechanisms, and never drag a sofa across your floors. Pricing is a flat rate agreed before we arrive, and every couch we collect is sorted for donation, reuse or responsible disposal in line with Dubai Municipality waste guidance — so a usable sofa is passed on rather than dumped.",
      ],
    },
    { kind: "h2", text: "Common Reasons for Sofa Removal" },
    {
      kind: "ul",
      items: [
        "A new couch is being delivered and the old sofa needs to go the same day.",
        "The sofa is sagging, broken or worn and no longer worth keeping or storing.",
        "Moving out or end-of-tenancy, leaving a heavy sofa behind in the apartment or villa.",
        "Downsizing from a large sectional to something that fits a smaller space.",
        "Pet damage, stains or odour on a fabric or leather couch that can't be cleaned out.",
        "Water or moisture damage that has left the sofa unhygienic to keep.",
        "Office or reception refresh, clearing tired lounge sofas before a new fit-out.",
      ],
    },
    {
      kind: "p",
      spans: [
        "If your situation isn't listed, it almost certainly still fits — send a photo and we'll arrange collection.",
      ],
    },
    { kind: "h2", text: "How Sofa Removal Works" },
    {
      kind: "ol",
      items: [
        "Send a photo. Message us a picture of the sofa, couch or recliner, with your area, floor and building access.",
        "Get a flat price. We confirm upfront pricing based on size, type and access — no hidden charges on the day.",
        "We dismantle and lift. Our crew splits sectionals, folds sofa beds and detaches recliner parts, then carries everything out — including from apartments without a service lift.",
        "We load and dispose. The sofa is loaded, your space is left clear, and the couch is taken for donation, reuse or responsible disposal.",
      ],
    },
    { kind: "h2", text: "What You Get" },
    {
      kind: "ul",
      items: [
        "Same-day sofa pickup across Dubai whenever crews are available",
        "Flat, upfront pricing with no hidden charges",
        "Heavy-lift crews who dismantle and carry every couch for you",
        "Single-sofa collections or full lounge and office clearouts",
        "Careful handling through narrow doorways, lifts and stairwells",
        "Donation of usable sofas and responsible disposal of the rest",
      ],
    },
    { kind: "h2", text: "Sofas We Remove" },
    {
      kind: "groups",
      items: [
        { label: "Standard couches", text: "two-seaters, three-seaters and loveseats" },
        { label: "Sectional and corner sofas", text: "L-shaped and U-shaped modular units, split for removal" },
        { label: "Recliners", text: "manual and electric reclining chairs and reclining sofas" },
        { label: "Sofa beds", text: "pull-out and fold-out sofa beds with heavy metal frames" },
        { label: "Material types", text: "leather, faux-leather and fabric sofas, including stained or damaged pieces" },
        { label: "Commercial seating", text: "office, reception and lounge sofas" },
        { label: "Outdoor sofas", text: "garden and balcony sofa sets" },
      ],
    },
    {
      kind: "p",
      spans: ["If your couch isn't on the list, ask us — if it's a sofa, we almost certainly take it."],
    },
    { kind: "h2", text: "Sofa Removal Across Dubai" },
    {
      kind: "p",
      spans: ["We collect sofas in every Dubai community, reaching both homes and businesses quickly."],
    },
    {
      kind: "p",
      spans: [
        "Residential scenarios: carrying a three-seater couch down from a high-floor apartment in Dubai Marina, splitting and removing a large L-shaped sectional from a villa in Arabian Ranches, clearing a worn sofa bed from a studio at end-of-tenancy in JVC, or collecting a pair of recliners from a townhouse in Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Commercial scenarios: clearing reception and lounge sofas from an office in Business Bay, removing tired waiting-area couches from a retail unit in Downtown Dubai, or taking surplus breakout sofas from a co-working floor on Palm Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Wherever you are in Dubai, the dismantling, lifting, loading and disposal are all handled by our team.",
      ],
    },
    { kind: "h2", text: "Related Services" },
    {
      kind: "p",
      spans: [
        "Sofa removal is often part of a bigger clearout. If other pieces need to go too, see ",
        { text: "Furniture Removal Dubai", href: "/services/furniture-removal-dubai" },
        ". For a whole property emptied room by room, ",
        { text: "House & Villa Clearance Dubai", href: "/services/house-clearance-dubai" },
        " handles it in one visit. And when the couch needs to be gone today, ",
        { text: "Same-Day Junk Removal Dubai", href: "/services/same-day-junk-removal-dubai" },
        " gets a crew to you fast.",
      ],
    },
  ],
  cta: {
    heading: "Book a Sofa Pickup",
    paragraphs: [
      [
        "Ready to get that old couch out of the way? Our Dubai crew can collect it today and take care of the dismantling, lifting, loading and responsible disposal — from a single sofa to a full lounge or office. Send a photo and we'll confirm a flat price before we arrive.",
      ],
      [
        "WhatsApp Us a photo for fast pricing, Call Now to speak with our team, or Book a Pickup at a time that suits you. Prefer to send the details in writing? Contact Us and we'll arrange collection.",
      ],
    ],
  },
  relatedAreas: [
    { anchor: "Sofa Removal in Dubai Marina", slug: "dubai-marina" },
    { anchor: "Sofa Removal in Downtown Dubai", slug: "downtown-dubai" },
    { anchor: "Sofa Removal in Business Bay", slug: "business-bay" },
    { anchor: "Sofa Removal in JVC", slug: "jvc" },
    { anchor: "Sofa Removal in Palm Jumeirah", slug: "palm-jumeirah" },
  ],
  faqs: [
    {
      q: "Can you remove a large sectional sofa that won't fit in the lift?",
      a: "Yes. Our Dubai crews split L-shaped and U-shaped sectional sofas into their separate modules on site, then carry each section down the stairwell or through the passenger lift where building rules allow. You don't lift anything — we handle the full dismantle-and-carry from your apartment to the truck.",
    },
    {
      q: "Do you take old leather and fabric sofas, including water-damaged ones?",
      a: "Yes. We remove leather, faux-leather and fabric sofas across Dubai, including couches that are stained, torn, odour-affected or water-damaged. Damaged sofas are taken for responsible disposal, while any couch still in usable condition is passed on for donation. Just send a photo so we can confirm a flat price.",
    },
    {
      q: "Can you remove an electric or manual recliner?",
      a: "Yes. We remove both manual and electric reclining sofas and chairs. For powered recliners our crew safely disconnects the motor and power supply, folds the mechanism, and lifts the heavy base out for you. Tell us it's a recliner when you book so we send the right crew.",
    },
    {
      q: "Will you collect just one old sofa, or do I need a full set?",
      a: "One sofa is fine. There's no minimum — we regularly do single-couch pickups across Dubai, whether it's a lone two-seater in an apartment or a single recliner from a villa. You can also combine it with other items in the same visit if you're clearing more.",
    },
    {
      q: "Can you take my old sofa on the same day my new one is delivered?",
      a: "Yes. We offer same-day sofa removal so you're never left with two couches in one room. Tell us your delivery window and we'll time the pickup of your old sofa around it, clearing the space before or right after your new one arrives.",
    },
  ],
};

// ─── Appliance Disposal Dubai ────────────────────────────────────────────────
export const applianceDisposalContent: ServiceContent = {
  seoTitle: "Appliance Disposal Dubai | Same-Day Fridge & Washer Removal",
  seoDescription:
    "Same-day appliance disposal in Dubai for fridges, freezers, washing machines, ovens, dishwashers and air conditioners. Insured crews disconnect, lift and haul. WhatsApp us to book a pickup.",
  intro:
    "Appliance disposal in Dubai is the collection, removal and responsible disposal of old refrigerators, freezers, washing machines, ovens, dishwashers and air conditioners from homes, villas and offices. Our crews disconnect, lift and haul every unit for you — often the same day. Book a Pickup on WhatsApp or Call Now to reserve a slot.",
  body: [
    { kind: "h2", text: "Why Dubai Households and Businesses Trust Us" },
    {
      kind: "p",
      spans: [
        "Old appliances are heavy, plumbed-in and sometimes still hold gas or refrigerant, so removing them safely takes more than muscle. We are a local, fully insured junk removal team that disconnects and hauls white goods across Dubai every day. Our uniformed crews safely unplug power, detach water hoses and drain lines before lifting a fridge, washing machine or oven out of your kitchen, protecting floors and worktops as they go. Pricing is a flat rate agreed before we arrive, with no surprises on the day. Every appliance we collect is taken for responsible disposal or recycling in line with Dubai Municipality waste guidance, and working units are passed on for reuse where possible.",
      ],
    },
    { kind: "h2", text: "Common Reasons for Appliance Disposal" },
    {
      kind: "ul",
      items: [
        "A new fridge, washing machine or oven is being delivered and the old one needs to go the same day.",
        "An appliance has broken down or stopped working and isn't worth repairing.",
        "Moving out or end-of-tenancy, leaving white goods behind in the kitchen or laundry.",
        "Upgrading or refreshing a kitchen and clearing out the old appliances.",
        "Replacing a faulty air conditioner or removing units from an unused room.",
        "Office or pantry upgrades that leave old fridges, water coolers or microwaves behind.",
        "Landlords swapping out tired appliances between tenants.",
      ],
    },
    {
      kind: "p",
      spans: [
        "If your reason isn't on the list, it almost certainly still fits — send a photo and we'll arrange collection.",
      ],
    },
    { kind: "h2", text: "How Appliance Disposal Works" },
    {
      kind: "ol",
      items: [
        "Send the details. Message a photo of the fridge, washer or appliance you want gone, with the size, floor and access.",
        "Get a flat price. We confirm upfront pricing based on the appliance, quantity and access — no hidden charges.",
        "We disconnect and lift. Our crew safely unplugs power, detaches water and drain hoses, and carries each unit out — defrosting isn't required.",
        "We load and dispose. The appliance is loaded and taken for responsible disposal or recycling, with working units passed on for reuse.",
      ],
    },
    { kind: "h2", text: "What You Get" },
    {
      kind: "ul",
      items: [
        "Same-day appliance pickup across Dubai whenever crews are available",
        "Flat, upfront pricing with no hidden charges",
        "Safe disconnection of power, water and drain lines by insured crews",
        "Single-appliance collections or full-kitchen and office clearouts",
        "Careful handling of heavy white goods through lifts and stairwells",
        "Responsible disposal and recycling, with reuse of working units",
      ],
    },
    { kind: "h2", text: "Appliances We Remove" },
    {
      kind: "groups",
      items: [
        { label: "Refrigeration", text: "refrigerators, fridge-freezers, chest freezers and ice makers" },
        { label: "Laundry", text: "washing machines, tumble dryers and washer-dryer combos" },
        { label: "Cooking", text: "ovens, cookers, range cookers, hobs and microwaves" },
        { label: "Dishwashing", text: "freestanding and built-in dishwashers" },
        { label: "Climate control", text: "window, split and portable air conditioners" },
        { label: "Office and pantry", text: "office fridges, water coolers, vending units and pantry appliances" },
      ],
    },
    {
      kind: "p",
      spans: [
        "If your appliance isn't listed, ask us — if it's a household or office appliance, we almost certainly take it.",
      ],
    },
    { kind: "h2", text: "Appliance Disposal Across Dubai" },
    {
      kind: "p",
      spans: [
        "We collect appliances in every Dubai community, reaching both homes and businesses quickly.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Residential scenarios: removing an old American-style fridge from a high-floor apartment in Dubai Marina, disconnecting and hauling a washing machine and dryer from a villa in Arabian Ranches, clearing a faulty oven from a studio at end-of-tenancy in JVC, or taking out a split air conditioner from a townhouse in Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Commercial scenarios: clearing a pantry fridge and water cooler from an office in Business Bay, removing tired microwaves and a dishwasher from a café in Downtown Dubai, or collecting surplus appliances from a serviced apartment on Palm Jumeirah.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Wherever you are in Dubai, the disconnection, lifting, loading and disposal are all handled by our team.",
      ],
    },
    { kind: "h2", text: "Related Services" },
    {
      kind: "p",
      spans: [
        "Appliance disposal often comes up during a bigger clearout. If old furniture also needs to go, see ",
        { text: "Furniture Removal Dubai", href: "/services/furniture-removal-dubai" },
        ". For a whole property emptied room by room, ",
        { text: "House & Villa Clearance Dubai", href: "/services/house-clearance-dubai" },
        " handles it in one visit. And when the appliance needs to be gone today, ",
        { text: "Same-Day Junk Removal Dubai", href: "/services/same-day-junk-removal-dubai" },
        " gets a crew to you fast.",
      ],
    },
  ],
  cta: {
    heading: "Book an Appliance Pickup",
    paragraphs: [
      [
        "Ready to get that old fridge, washing machine or air conditioner out of the way? Our Dubai crew can collect it today and handle the disconnection, lifting, loading and responsible disposal — from a single appliance to a full kitchen or office. Send a photo and we'll confirm a flat price before we arrive.",
      ],
      [
        "WhatsApp Us a photo for fast pricing, Call Now to speak with our team, or Book a Pickup at a time that suits you. Prefer to send the details in writing? Contact Us and we'll arrange collection.",
      ],
    ],
  },
  relatedAreas: [
    { anchor: "Appliance Disposal in Dubai Marina", slug: "dubai-marina" },
    { anchor: "Appliance Disposal in Downtown Dubai", slug: "downtown-dubai" },
    { anchor: "Appliance Disposal in Business Bay", slug: "business-bay" },
    { anchor: "Appliance Disposal in JVC", slug: "jvc" },
    { anchor: "Appliance Disposal in Palm Jumeirah", slug: "palm-jumeirah" },
  ],
  faqs: [
    {
      q: "Do I need to disconnect my washing machine or dishwasher before pickup?",
      a: "No. Our Dubai crew disconnects the water supply, drain hose and power for you before removing a washing machine or dishwasher. Just keep the taps accessible and let us know if the unit is built in, so we arrive ready to uninstall and lift it out safely.",
    },
    {
      q: "Can you remove a fridge or freezer that hasn't been defrosted?",
      a: "Yes. You don't need to defrost the fridge or freezer before we arrive — our crew manages any water and removes the unit as it is. We take refrigerators, fridge-freezers and chest freezers across Dubai and handle each one for responsible disposal or recycling.",
    },
    {
      q: "Do you remove built-in or integrated ovens and dishwashers?",
      a: "Yes. We uninstall built-in and integrated appliances, including ovens, hobs and dishwashers, detaching them from the kitchen cabinetry and disconnecting power or water first. Send a photo of the unit and its surround so we confirm access and a flat price before the crew arrives to arrange collection.",
    },
    {
      q: "Can you take a wall-mounted or split air conditioner unit?",
      a: "Yes. We remove window, portable and split air conditioners across Dubai, including the indoor and outdoor units. Our crew disconnects each unit safely before removal. Tell us the air conditioner type and location when you book a pickup so we send a crew equipped for the job.",
    },
    {
      q: "What happens to my old appliances after collection?",
      a: "After collection, appliances are taken for responsible disposal or recycling in line with Dubai Municipality waste guidance. Any unit still in working order is passed on for reuse where possible, so your old fridge, washer or microwave is cleared properly rather than left to dump.",
    },
  ],
};
