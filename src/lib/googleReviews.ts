// Authentic Google Business Profile reviews for Junk Services Dubai.
// Single source of truth for the homepage GoogleReviews slider and for the
// aggregateRating/review JSON-LD emitted in app/layout.tsx — never hardcode
// review copy anywhere else.
export type GoogleReview = {
  id: string;
  name: string;
  rating: number;
  text: string;
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "aisling-mcatamney",
    name: "Aisling McAtamney",
    rating: 5,
    text: "Great company, quick, easy and lovely customer service!",
  },
  {
    id: "mariela-brandani",
    name: "Mariela Brandani",
    rating: 5,
    text: "Great option for junk removal, respond quickly, show up on time, good communication. Very recommended",
  },
  {
    id: "sergey-kharkov",
    name: "Сергей Харьков",
    rating: 5,
    text: "In time, politely. Reasonable price",
  },
  {
    id: "kavita-srinivasan",
    name: "Kavita Srinivasan",
    rating: 5,
    text: "Quick, efficient and very easy to work with.",
  },
  {
    id: "edelle",
    name: "Edelle",
    rating: 5,
    text: "They were very responsive and easy to transact with. They came immediately upon my request and they picked up our items for removal smoothly without damage. Thank you!",
  },
  {
    id: "bianca-du-plessis",
    name: "bianca du plessis",
    rating: 5,
    text: "Great service would use them again",
  },
  {
    id: "aaron-godinho",
    name: "Aaron Godinho",
    rating: 5,
    text: "Excellent service. I messaged the evening before and the team was there the next morning as scheduled on time! They are honest and very reasonable. Definitely recommend. Adnan is your guy!",
  },
  {
    id: "abla-benyahia",
    name: "Abla Benyahia",
    rating: 5,
    text: "Exceptional service. I asked 3 companies before asking Junk Removal and they were all overpriced or late. But Junk Removal has been very punctual, seemless experience, payment made online and they took the Junk whilst I was at the office, Adnan and informed me all along via messages. Really happy about the service, I would highly recommend!!",
  },
  {
    id: "matt-cooper-bradfield",
    name: "Matt Cooper-Bradfield",
    rating: 5,
    text: "Used them for garden waste clearance from Arabian Ranches. They were low-cost, quick and efficient. Highly recommended.",
  },
  {
    id: "kim",
    name: "Kim",
    rating: 5,
    text: "Excellent service - and they were super responsive compared to competitors",
  },
  {
    id: "clare-docherty",
    name: "Clare Docherty",
    rating: 5,
    text: "Efficient service - very helpful",
  },
  {
    id: "peter-hadjidakis",
    name: "Peter Hadjidakis",
    rating: 5,
    text: "Great and fast service, Adnan and his colleague were very helpful, got everything out of our house at short notice. Highly recommended!",
  },
  {
    id: "mike-mccormick",
    name: "Mike McCormick",
    rating: 5,
    text: "The guys were awesome. On time. Super quick and efficient. Highly recommend",
  },
  {
    id: "razwan-habib",
    name: "Razwan Habib",
    rating: 5,
    text: "Very good experience with this company like very helpful people and with the full care movement",
  },
  {
    id: "tarek-itani",
    name: "Tarek Itani",
    rating: 5,
    text: "Arrived one time and left the place clean",
  },
  {
    id: "andy-dutnall",
    name: "Andy Dutnall",
    rating: 5,
    text: "Quick, efficient, well priced - recommend!",
  },
  {
    id: "shane-khanna",
    name: "Shane Khanna",
    rating: 5,
    text: "Adnan was very prompt in responding, an economical quote and his team and he himself were on time and were very efficient.",
  },
  {
    id: "joe-gurnett",
    name: "Joe Gurnett",
    rating: 5,
    text: "Great service! Arrived straight away and we’re done very quick.",
  },
  {
    id: "pauly",
    name: "Pauly",
    rating: 5,
    text: "Super fast, polite and super professional. Highly recommended. Will use again.",
  },
  { id: "rebecca-coby", name: "Rebecca Coby", rating: 5, text: "Great service! Highly recommend." },
  { id: "perrine-devaux", name: "Perrine DEVAUX", rating: 5, text: "Great service." },
  {
    id: "m-f",
    name: "M F",
    rating: 5,
    text: "These guys are like magic. They cleared the house from everything in minutes. Highly recommend.",
  },
  {
    id: "martin-faucheux",
    name: "Martin Faucheux",
    rating: 5,
    text: "Excellent service! They went beyond expectations. 100% recommended.",
  },
  { id: "nourj-hamzehop", name: "nourj hamzehop", rating: 5, text: "Quick to respond." },
  {
    id: "v-shopsuae",
    name: "V Shopsuae",
    rating: 5,
    text: "They are super professional and efficient. They wrapped my glass items perfectly and nothing broke or was damaged. Highly recommended.",
  },
  {
    id: "ben-dixon",
    name: "Ben Dixon",
    rating: 5,
    text: "Team was very efficient and came the same day. Strongly recommend!",
  },
  {
    id: "taghrid-elsary",
    name: "Taghrid Elsary",
    rating: 5,
    text: "Team was very fast and very professional. I was really impressed they came the same day as I needed them urgently. Highly recommended.",
  },
  {
    id: "alex-bambrough",
    name: "Alex Bambrough",
    rating: 5,
    text: "Great service. Came as soon as I called and were happy to take more rubbish than planned after arriving. Did the job quickly and left everything tidy. Will use again.",
  },
  {
    id: "zee-cee",
    name: "Zee Cee",
    rating: 5,
    text: "Had a very good experience with them. Very good service.",
  },
  {
    id: "anna-cook",
    name: "Anna Cook",
    rating: 5,
    text: "Same day service, quick responses, very efficient! Will use services again.",
  },
  { id: "josh-rodger", name: "Josh Rodger", rating: 5, text: "Excellent service + quick." },
  {
    id: "ashna-basheer",
    name: "Ashna Basheer",
    rating: 5,
    text: "I called them for furniture removal, they have completed the task with extreme professionalism.",
  },
  {
    id: "michael-hanna",
    name: "Michael Hanna",
    rating: 5,
    text: "Extremely helpful, even when the security of the building was not helping. Adnan and Khalil were more than up to the task and cleaned right after them.",
  },
  {
    id: "tawnya-tamayo",
    name: "Tawnya Tamayo",
    rating: 5,
    text: "I sent a WhatsApp to inquire about items being picked up. They asked for pictures and soon after I sent and they scheduled a pickup which came within the hour. Two very courteous men came to pick up a variety of items from a golf club set to mainly children’s toys, unopened boxes of crafts and projects, stuffed animals, purses and puzzles.... they packed everything up very quickly and efficiently and had pleasant demeanors. Highly recommend. Thank you kindly!",
  },
  { id: "cristian-rodriguez", name: "Cristian Rodriguez", rating: 5, text: "Fast" },
  {
    id: "cristina-mures-bautista",
    name: "Dra. Cristina Mures Bautista",
    rating: 5,
    text: "The guys came and did an excellent job helping us to assemble a few cabinets that no one could do. They were fast, efficient and polite, very helpful and I will call them more times for help with our furniture. Excellent job, 10 out of 10!",
  },
  {
    id: "tony-delos-santos",
    name: "Tony Delos Santos",
    rating: 5,
    text: "Thank you for the service.",
  },
  {
    id: "marc",
    name: "Marc",
    rating: 5,
    text: "Quick response, fair price and fast collection. I would recommend!",
  },
  {
    id: "andreask-keeler",
    name: "Andreask Keeler",
    rating: 5,
    text: "Fast. Smooth. Reliable. 3 things you want when booking any service. They responded to my initial inquiry within minutes and at my house the next day. Work was done thoroughly and they communicated the whole way.",
  },
  {
    id: "juan-castano",
    name: "Juan Castano",
    rating: 5,
    text: "Great and quick service. Highly recommended.",
  },
  { id: "alex-martin", name: "Alex Martin", rating: 5, text: "Excellent Job" },
  {
    id: "joe-sleiman",
    name: "Joe Sleiman",
    rating: 5,
    text: "Excellent job clean fast and professional",
  },
  {
    id: "lauren-tunio",
    name: "Lauren Tunio",
    rating: 5,
    text: "Great service, fast collection - very happy 😃 Thank you!",
  },
  {
    id: "elya-achibaeva",
    name: "Эля Ачибаева",
    rating: 5,
    text: "Very fast, clean and organised. Good job 👏 Definitely recommend 👌",
  },
  { id: "sergii-anufriienko", name: "Sergii Anufriienko", rating: 5, text: "Good price, in time." },
  {
    id: "rami-hanna",
    name: "Rami Hanna",
    rating: 5,
    text: "Excellent junk removal service in Dubai. I called them on short notice and they arrived the same day, cleared everything quickly, and left the place clean. Special thanks to Adnan and Muhammad, both were professional, polite, and hardworking. Fair pricing and no hidden charges. Highly recommended for house clearance, furniture removal, and general waste collection in Dubai. 5 stars.",
  },
  {
    id: "sanjay-menon",
    name: "Sanjay Menon",
    rating: 5,
    text: "Wanted to remove my mattress. They came on Same day, as per committed timelines. Managed everything themselves. Now I know whom to be in touch for removing such heavy weight items. Thanks guys",
  },
  {
    id: "nicole",
    name: "Nicole",
    rating: 5,
    text: "Efficient communication via WhatsApp. Video provided as part of service. Just be sure to provide images of what you want removed.",
  },
  {
    id: "jalal-careem",
    name: "Jalal Careem",
    rating: 5,
    text: "Good and prompt service, initial price a bit high but are able to agree something which is fair.",
  },
  {
    id: "valentina-karstedt",
    name: "Valentina Karstedt",
    rating: 5,
    text: "Great service. They came very quickly and took everything. Definitely recommended 👍🏻",
  },
  { id: "ryan-page", name: "Ryan Page", rating: 5, text: "Quick, easy and great service!" },
  { id: "michelle-rouhana", name: "Michelle Rouhana", rating: 5, text: "Fast and clean 👌" },
  { id: "alessio", name: "Alessio", rating: 5, text: "Very good company, and cheap prices" },
  {
    id: "semih-ayvaci",
    name: "Semih Ayvaci",
    rating: 5,
    text: "I found them online, first one. They came within a day to remove my build in closet. Done fairly quickly and neatly reasonable priced.",
  },
];

export const GOOGLE_REVIEW_COUNT = GOOGLE_REVIEWS.length;

export const GOOGLE_AVERAGE_RATING =
  Math.round((GOOGLE_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / GOOGLE_REVIEW_COUNT) * 10) /
  10;
