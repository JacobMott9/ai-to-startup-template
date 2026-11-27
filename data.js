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
  { id: 1, name: "Alex", handicap: 8, availability: "Saturday mornings", category: "Competitive", location: "Halifax", description: "Looking for a steady foursome for 18 holes.", photo: "assets/alex.svg" },
  { id: 2, name: "Jamie", handicap: 18, availability: "Sunday afternoons", category: "Social", location: "Halifax", description: "Hopes to meet relaxed players for a 9-hole round.", photo: "assets/jamie.svg" },
  { id: 3, name: "Morgan", handicap: 12, availability: "Weekday evenings", category: "Competitive", location: "Halifax", description: "Interested in a similar-skill group for regular rounds.", photo: "assets/morgan.svg" },
  { id: 4, name: "Riley", handicap: 15, availability: "Friday afternoons", category: "Social", location: "Dartmouth", description: "Enjoys a relaxed pace and trying different local courses.", photo: "assets/casey.svg" },
  { id: 5, name: "Quinn", handicap: 23, availability: "Saturday afternoons", category: "Beginner", location: "Dartmouth", description: "Looking for friendly company while building confidence on the course.", photo: "assets/jamie.svg" },
  { id: 6, name: "Avery", handicap: 5, availability: "Early weekday mornings", category: "Competitive", location: "Dartmouth", description: "Hopes to find a regular group for focused 18-hole rounds.", photo: "assets/sam.svg" },
  { id: 7, name: "Taylor", handicap: 24, availability: "Weekend mornings", category: "Beginner", location: "Bedford", description: "New to golf and looking for patient partners.", photo: "assets/taylor.svg" },
  { id: 8, name: "Jordan", handicap: 10, availability: "Tuesday evenings", category: "Competitive", location: "Bedford", description: "Enjoys a friendly challenge and regular rounds.", photo: "assets/morgan.svg" },
  { id: 9, name: "Casey", handicap: 29, availability: "Friday afternoons", category: "Social", location: "Bedford", description: "Looking for welcoming players for casual 9-hole games.", photo: "assets/casey.svg" },
  { id: 10, name: "Sam", handicap: 4, availability: "Early mornings", category: "Competitive", location: "Antigonish", description: "Seeking lower-handicap players for challenging 18-hole matches.", photo: "assets/sam.svg" },
  { id: 11, name: "Drew", handicap: 20, availability: "Thursday afternoons", category: "Social", location: "Antigonish", description: "Prefers easygoing rounds and meeting new players.", photo: "assets/alex.svg" },
  { id: 12, name: "Cameron", handicap: 13, availability: "Saturday afternoons", category: "Social", location: "Antigonish", description: "Happy to play nine or eighteen holes with a friendly group.", photo: "assets/jamie.svg" },
  { id: 13, name: "Ellis", handicap: 17, availability: "Wednesday evenings", category: "Social", location: "Wolfville", description: "Looking for regular midweek rounds with local golfers.", photo: "assets/morgan.svg" },
  { id: 14, name: "Rowan", handicap: 7, availability: "Sunday mornings", category: "Competitive", location: "Wolfville", description: "Enjoys a quick round and a bit of friendly competition.", photo: "assets/sam.svg" },
  { id: 15, name: "Parker", handicap: 32, availability: "Weekend afternoons", category: "Beginner", location: "Wolfville", description: "Still learning and keen to find supportive playing partners.", photo: "assets/taylor.svg" },
  { id: 16, name: "Devon", handicap: 11, availability: "Monday evenings", category: "Competitive", location: "Sydney", description: "Interested in regular rounds with golfers at a similar level.", photo: "assets/alex.svg" },
  { id: 17, name: "Blair", handicap: 26, availability: "Saturday mornings", category: "Social", location: "Sydney", description: "Looking for relaxed weekend games and good company.", photo: "assets/casey.svg" },
  { id: 18, name: "Finley", handicap: 19, availability: "Friday evenings", category: "Social", location: "Sydney", description: "Enjoys casual nine-hole rounds after work.", photo: "assets/jamie.svg" }
];
