import type { ContentBlock, CTAContent, FAQ, LinkRef } from "./site";

// Approved, verbatim authored content for area spokes. Authored copy only —
// no rendering logic here. Merged into AREAS in ./site.ts.
type AreaContent = {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  body: ContentBlock[];
  cta: CTAContent;
  relatedAreas: LinkRef[];
  faqs: FAQ[];
};

// ─── Dubai Marina ────────────────────────────────────────────────────────────
export const dubaiMarinaContent: AreaContent = {
  seoTitle: "Junk Removal Dubai Marina | Same-Day Apartment Pickup",
  seoDescription:
    "Junk removal in Dubai Marina for high-rise apartments, holiday homes and offices. Service-lift access and same-day end-of-tenancy clear-outs. WhatsApp us to book a pickup.",
  intro:
    "Junk removal in Dubai Marina is the collection and responsible disposal of unwanted furniture, appliances and clutter from the area's high-rise apartments, holiday homes and offices. Our crews work with Marina tower service lifts and building rules to clear it all for you, often the same day. Book a Pickup on WhatsApp or Call Now to arrange collection.",
  body: [
    { kind: "h2", text: "Junk Removal Built for Dubai Marina's Towers" },
    {
      kind: "p",
      spans: [
        "Dubai Marina is one of the city's most densely built waterfront communities, where life happens dozens of floors up around the canal. Clearing junk here isn't the same as clearing a villa — it means working around residents' service lifts, tight loading bays and busy podium parking in landmark towers like Princess Tower, Cayan Tower, Marina Gate and Marina 101. Our crews know the Marina well: we book the service lift, follow each building's moving rules and timing windows, and carry everything down without blocking the lobby or the tram-side walkways. Whether your apartment overlooks the Marina promenade or faces JBR and the beach, we reach it and clear it.",
      ],
    },
    { kind: "h2", text: "What We Clear in Dubai Marina" },
    {
      kind: "p",
      spans: [
        "Marina homes are almost all apartments — studios, one- and two-bedroom units and larger penthouses — so most jobs here are furniture, appliances and household clutter rather than garden waste. We remove old sofas, beds and wardrobes, fridges, washing machines and other appliances, mattresses, boxes and the general clutter that builds up in apartment storage rooms. For tenants and owners clearing a whole flat, our ",
        { text: "Junk Removal Dubai", href: "/services/junk-removal-dubai" },
        " service handles the full mix in one visit; when a single bulky item or a fast clear-out is all you need, ",
        { text: "Same-Day Junk Removal Dubai", href: "/services/same-day-junk-removal-dubai" },
        " gets a crew to you quickly; and for the heavy pieces alone, ",
        { text: "Furniture Removal Dubai", href: "/services/furniture-removal-dubai" },
        " takes care of the lifting. We also clear office and retail units in the Marina's lower-floor commercial spaces and around Dubai Marina Mall.",
      ],
    },
    { kind: "h2", text: "Marina Towers, Access and Parking" },
    {
      kind: "p",
      spans: [
        "Access is the part most people worry about, and it's exactly the part we plan for. Many Marina towers require the service lift to be booked in advance and only allow moves during set hours, often with a refundable deposit or a move permit from building management — we work within those rules so your collection runs smoothly. We use the building's loading bay or designated contractor parking rather than blocking scarce visitor bays, coordinate with security and concierge on arrival, and keep the job quick so the lift is freed up for other residents. From the Marina Walk towers to the quieter clusters near Dubai Marina Mall and the tram line, we've cleared apartments right across the community.",
      ],
    },
    { kind: "h2", text: "Common Junk Removal Scenarios in Dubai Marina" },
    {
      kind: "p",
      spans: ["A handful of situations come up again and again in the Marina:"],
    },
    {
      kind: "ul",
      items: [
        "End-of-tenancy move-outs, where an apartment has to be handed back empty and broom-clean before the checkout inspection.",
        "Holiday-home and short-let turnovers, where furniture and leftover items need clearing quickly between guests or before a new season.",
        "Apartment refreshes and renovations, where old furniture, fittings and packaging are left behind — we remove the junk so the unit is clear (we handle the clear-out only, not the building work).",
        "Furniture or appliance upgrades, where the old pieces need to be gone the same day the new ones are delivered.",
        "Office and retail units in the Marina clearing desks, stock or fittings before a new tenant moves in.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Whatever the reason, we bring the right-sized crew and a flat, upfront price agreed before we start.",
      ],
    },
    { kind: "h2", text: "Why Dubai Marina Residents Choose Us" },
    {
      kind: "p",
      spans: [
        "We are a local, fully insured junk removal team that works in Dubai Marina almost every day. Our uniformed crews protect lift interiors, lobby floors and apartment doorways while they carry bulky items out, sort what we take for reuse, donation or responsible disposal in line with Dubai Municipality waste guidance, and leave your apartment clean. Because we already know the towers and their moving rules, there's no fumbling at the concierge desk and no surprise hold-ups — just a quick, tidy collection and a price you agreed up front.",
      ],
    },
  ],
  cta: {
    heading: "Book a Junk Pickup in Dubai Marina",
    paragraphs: [
      [
        "Need junk cleared from your Marina apartment, holiday home or office? Tell us your tower, floor and what needs to go, and our crew will handle the service-lift booking, lifting and loading — clearing it all at a flat, upfront price, often the same day. You won't touch a thing.",
      ],
      [
        "WhatsApp Us a photo for fast pricing, Call Now to speak with our team, or Schedule a Pickup at a time that fits your building's move hours. Managing a short-let or several units? Contact Us and we'll arrange collection.",
      ],
    ],
  },
  relatedAreas: [
    { anchor: "Jumeirah", slug: "jumeirah" },
    { anchor: "Palm Jumeirah", slug: "palm-jumeirah" },
    { anchor: "JVC", slug: "jvc" },
    { anchor: "Business Bay", slug: "business-bay" },
    { anchor: "Downtown Dubai", slug: "downtown-dubai" },
  ],
  faqs: [
    {
      q: "Do you follow the service-lift and moving rules in Dubai Marina towers?",
      a: "Yes. Most Marina towers require the service lift to be booked and only allow moves within set hours, sometimes with a deposit or move permit from building management. We arrange this with you, work inside those windows, and use the loading bay so your collection runs smoothly without holding up other residents.",
    },
    {
      q: "Can you remove junk from a high-floor apartment in Dubai Marina?",
      a: "Yes. We clear apartments on any floor in the Marina, from podium-level units to the upper floors of towers like Princess Tower and Marina 101. Our crew uses the booked service lift to carry furniture, appliances and boxes down, so even a top-floor clear-out is handled without you lifting a thing.",
    },
    {
      q: "Can you clear a holiday-home apartment between guest stays in Dubai Marina?",
      a: "Yes. We handle short-let and holiday-home turnovers across Dubai Marina, clearing old furniture, broken items and leftover belongings quickly and discreetly between bookings. Tell us your changeover window and we'll time the pickup around it so the apartment is ready for the next guest or the new season.",
    },
    {
      q: "Do you handle end-of-tenancy junk clear-outs before a Marina handover?",
      a: "Yes. We time end-of-tenancy collections around your checkout date, clearing the apartment completely so it's empty and broom-clean for the handover inspection. Let us know your handover deadline when you book and we'll schedule the Marina pickup so nothing is left behind in the flat or its storage.",
    },
    {
      q: "Where will your crew park in Dubai Marina with limited visitor parking?",
      a: "We use the tower's loading bay or designated contractor parking and coordinate with building security on arrival, rather than taking up scarce visitor bays. We keep the vehicle there only as long as the job needs, so the collection stays quick and doesn't disrupt the building's parking or the busy roads around the Marina.",
    },
  ],
};

// ─── Downtown Dubai ──────────────────────────────────────────────────────────
export const downtownDubaiContent: AreaContent = {
  seoTitle: "Junk Removal Downtown Dubai | Same-Day Apartment Pickup",
  seoDescription:
    "Junk removal in Downtown Dubai for Burj Khalifa-area apartments, serviced residences, offices and retail units. Building-permit access, same-day pickup. WhatsApp us to book.",
  intro:
    "Junk removal in Downtown Dubai is the collection and responsible disposal of unwanted furniture, appliances and clutter from the apartments, serviced residences, offices and retail units clustered around Burj Khalifa and The Dubai Mall. Our crews work with Downtown's strict tower management, heavy boulevard traffic and tight parking to clear it all for you, often the same day. Book a Pickup on WhatsApp or Call Now to arrange collection.",
  body: [
    { kind: "h2", text: "Junk Removal in the Heart of Downtown Dubai" },
    {
      kind: "p",
      spans: [
        "Downtown Dubai is the city's flagship mixed-use district — a dense cluster of luxury high-rise towers, hotels, offices and world-famous attractions built around Burj Khalifa and The Dubai Mall. Between the Dubai Fountain, Dubai Opera, Souk Al Bahar and the always-busy Sheikh Mohammed bin Rashid Boulevard, this is one of the most high-traffic, tightly managed neighbourhoods in Dubai. Clearing junk here means more than lifting furniture: it means working around tourist footfall, premium building security and narrow loading windows. Our crews know Downtown's towers, the Boulevard's rhythm and its quieter low-rise Old Town corners, so we get in, clear your space and get out cleanly.",
      ],
    },
    { kind: "h2", text: "What We Clear in Downtown Dubai" },
    {
      kind: "p",
      spans: [
        "Downtown is overwhelmingly apartments — from compact studios in Boulevard towers to large residences in Burj Khalifa, the Address towers and BLVD Heights, plus serviced and hotel apartments and the low-rise Old Town homes near Souk Al Bahar. Most jobs are therefore furniture, appliances and household clutter rather than garden waste: old sofas, beds and wardrobes, fridges, washing machines, mattresses, boxes and store-room overflow. For a full apartment clear-out our ",
        { text: "Junk Removal Dubai", href: "/services/junk-removal-dubai" },
        " service handles the whole mix in one visit; for a single heavy piece, ",
        { text: "Furniture Removal Dubai", href: "/services/furniture-removal-dubai" },
        " does the lifting; and when it has to be gone today, ",
        { text: "Same-Day Junk Removal Dubai", href: "/services/same-day-junk-removal-dubai" },
        " gets a crew to you fast. We also clear offices in Boulevard Plaza and Emaar Square and retail units around The Dubai Mall.",
      ],
    },
    { kind: "h2", text: "Downtown Access, Traffic and Parking" },
    {
      kind: "p",
      spans: [
        "Access is where Downtown is genuinely different. The roads around The Dubai Mall and the Boulevard are busy from midday into the night, and they can close partially during Dubai Fountain shows, concerts at Dubai Opera and major events — so timing a collection matters. We plan pickups around peak footfall, often using earlier or off-peak windows, and we work with each tower's building management on the service-lift bookings, move permits and concierge access that luxury Downtown residences typically require. Rather than chasing scarce street parking, we use the building's basement loading bay or coordinate with valet and security, keeping the vehicle in place only as long as the job needs. From the upper floors of the Burj Khalifa-area towers to the low-rise Old Town clusters, we've cleared them.",
      ],
    },
    { kind: "h2", text: "Common Junk Removal Scenarios in Downtown Dubai" },
    {
      kind: "p",
      spans: ["A few situations come up repeatedly in Downtown:"],
    },
    {
      kind: "ul",
      items: [
        "End-of-tenancy move-outs from Boulevard and Address towers, where the apartment must be handed back empty before inspection.",
        "Serviced and hotel-apartment turnovers, where furniture and leftover items are cleared quickly between guests.",
        "Owners in Burj Khalifa-area residences upgrading furniture or appliances and needing the old pieces gone the same day the new ones arrive.",
        "Old Town apartment refreshes near Souk Al Bahar, where narrow access and shared lifts make a planned clear-out easier.",
        "Office clear-outs in Boulevard Plaza or Emaar Square, with desks, chairs and fittings removed before a new tenant.",
        "Retail units near The Dubai Mall clearing old stock, shelving and display fittings during a brand change.",
      ],
    },
    {
      kind: "p",
      spans: [
        "Whatever the setting, we bring the right-sized crew and a flat, upfront price agreed before we start.",
      ],
    },
    { kind: "h2", text: "Why Downtown Dubai Chooses Us" },
    {
      kind: "p",
      spans: [
        "We are a local, fully insured junk removal team that works in Downtown Dubai constantly, and we understand how exacting its buildings and timings can be. Our uniformed crews protect lift interiors, marble lobbies and apartment doorways, sort what we collect for reuse, donation or responsible disposal in line with Dubai Municipality waste guidance, and leave your space clean. Because we already know the towers, the Boulevard traffic and the building rules, there are no hold-ups at security and no surprises on the day — just a quick, discreet collection at a price you agreed up front.",
      ],
    },
  ],
  cta: {
    heading: "Book a Junk Pickup in Downtown Dubai",
    paragraphs: [
      [
        "Need junk cleared from your Downtown apartment, serviced residence, office or retail unit? Tell us your tower, floor and what needs to go, and our crew will handle the building permits, lifting and loading — clearing it all at a flat, upfront price, often the same day and timed around the Boulevard traffic. You won't lift a thing.",
      ],
      [
        "WhatsApp Us a photo for fast pricing, Call Now to speak with our team, or Schedule a Pickup at a time that works for your building. Managing serviced units or an office move? Contact Us and we'll arrange collection.",
      ],
    ],
  },
  relatedAreas: [
    { anchor: "Business Bay", slug: "business-bay" },
    { anchor: "Dubai Marina", slug: "dubai-marina" },
    { anchor: "Jumeirah", slug: "jumeirah" },
    { anchor: "Palm Jumeirah", slug: "palm-jumeirah" },
    { anchor: "JVC", slug: "jvc" },
  ],
  faqs: [
    {
      q: "Can you still collect during Dubai Mall traffic or a Dubai Fountain event in Downtown?",
      a: "Yes. We plan Downtown pickups around the busiest times near The Dubai Mall and the Boulevard, using off-peak or earlier windows when fountain shows, Dubai Opera events or road closures slow the area down. Tell us your tower and we'll pick a slot that avoids the worst of the traffic and footfall.",
    },
    {
      q: "Do you handle the building rules in Downtown towers like the Boulevard or Address residences?",
      a: "Yes. Premium Downtown towers usually require a service-lift booking, a move permit or NOC, and concierge sign-in. We arrange these with you and the building management ahead of time, work within the approved hours, and use the basement loading bay so the collection runs smoothly without disturbing other residents.",
    },
    {
      q: "Can you clear a serviced or hotel apartment in Downtown Dubai between guests?",
      a: "Yes. We handle serviced-residence and hotel-apartment turnovers across Downtown, removing old furniture, broken items and leftover belongings quickly and discreetly between stays. Share your changeover window and we'll time the pickup so the unit is ready for the next guest without disrupting the building's front-of-house.",
    },
    {
      q: "Where will your crew park in Downtown with limited parking near The Dubai Mall?",
      a: "We use the tower's basement loading bay or coordinate with valet and security on arrival, rather than competing for scarce public parking around The Dubai Mall and the Boulevard. We keep the vehicle in place only as long as the job needs, so the collection stays quick and doesn't add to Downtown's congestion.",
    },
    {
      q: "Do you also clear the low-rise Old Town apartments near Souk Al Bahar, not just the high towers?",
      a: "Yes. As well as the Burj Khalifa-area high-rises, we clear the low-rise Old Town residences near Souk Al Bahar. These have their own narrow lifts and shared access, so we plan the route and timing in advance and carry everything out by hand where needed, leaving the apartment clean and clear.",
    },
  ],
};
