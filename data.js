// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep its fields (id, name, category,
// description, location, photo) consistent with app.js.
// ============================================================

const STARTUP = {
  name: "TeeMates",
  tagline: "Find golf partners who match your game and your schedule.",
  pitch: "TeeMates helps golfers of all levels find playing partners nearby by matching handicap, availability and preferred course or location."
};

const MEMBERSHIP_PLANS = [
  { id: "free", name: "Free", monthlyFee: 0 },
  { id: "fairway", name: "Fairway", monthlyFee: 5 },
  { id: "club", name: "Club", monthlyFee: 10 }
];

const LISTINGS = [
  { id: 1, name: "Alex - 8 handicap", category: "Competitive", location: "Halifax", description: "Available Saturday morning. Looking for a steady foursome for 18 holes.", photo: "assets/alex.svg" },
  { id: 2, name: "Jamie - 18 handicap", category: "Social", location: "Dartmouth", description: "Free Sunday afternoons. Hopes to meet relaxed players for a 9-hole round.", photo: "assets/jamie.svg" },
  { id: 3, name: "Morgan - 12 handicap", category: "Competitive", location: "Bedford", description: "Open weekday evenings. Interested in a similar-skill group for regular rounds.", photo: "assets/morgan.svg" },
  { id: 4, name: "Taylor - 24 handicap", category: "Beginner", location: "Antigonish", description: "New to golf and looking for patient partners on weekends.", photo: "assets/taylor.svg" },
  { id: 5, name: "Sam - 4 handicap", category: "Competitive", location: "Wolfville", description: "Available early mornings. Seeking low-handicap players for challenging 18-hole matches.", photo: "assets/sam.svg" },
  { id: 6, name: "Casey - 30 handicap", category: "Social", location: "Sydney", description: "Free most Fridays. Looking for friendly beginner or mid-level golfers for 9 holes.", photo: "assets/casey.svg" }
];
