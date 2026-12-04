/* ===== EDIT THIS FILE TO CHANGE YOUR DETAILS. It updates every page. ===== */
const CONFIG = {
  name: "Play Co.",                   // change the name here, it updates everywhere
  tagline: "We bring the play to you",
  area: "Johannesburg",
  whatsapp: "27817727512",            // full number without + or 0, e.g. 27821234567
  phoneDisplay: "081 772 7512",
  email: "",                          // e.g. hello@example.com
  instagram: "play_creativesco",                      // your handle (e.g. "playco_za") or the full link
  facebook: "playcocreatives",                       // page name or full link
  tiktok: "",                         // handle or full link
  giftCutoff: "10 December",          // last day to order Christmas gifts
  formKey: "YOUR_ACCESS_KEY",         // optional: a free web3forms.com key also emails you a copy

  /* PHOTO GALLERIES UPDATE THEMSELVES when you fill in these 2 lines.
     Then just upload photos into the folders images/gallery and images/art (and PDFs into downloads). */
  github: { user: "playcreativeco-ux", repo: "creative.github.io-playco", branch: "main" },

  /* Only needed if you did NOT fill in the github lines above: list photo paths by hand, e.g. "images/gallery/henna-1.jpg" */
  gallery: ["images/gallery/face-1.jpg", "images/gallery/face-2.jpg", "images/gallery/face-3.jpg", "images/gallery/face-4.jpg", "images/gallery/face-5.jpg", "images/gallery/face-6.jpg", "images/gallery/face-7.jpg", "images/gallery/face-8.jpg", "images/gallery/henna-1.jpg", "images/gallery/henna-2.jpg", "images/gallery/henna-3.jpg"],
  art: [],
  downloads: ["downloads/how-do-i-feel.pdf"],

  /* POP-UPS: add a line for each pop-up. Delete the lines when they are over. Example:
     {date: "Sat 6 Dec, 10:00 to 14:00", place: "Friend's yard, Soweto", note: "Face painting R50 a face"} */
  popups: [],

  /* LAUNCH SPECIAL: shows as a gold banner on the home page. Change the words or the date, or leave it empty ("") to hide it. */
  special: "Launch offer: book before 25 December and the first 5 bookings of 2 or more activity stations get 1 free activity station!",
  specialUntil: "2026-12-25",   // the banner hides itself after this date (YYYY-MM-DD). Leave "" to keep it showing.

};
const PRICES = {                      // change the numbers here, the calculator follows
  station: 300,     // one activity for 1 hour, up to 10 children
  extraChild: 25,   // each extra child, per activity per hour
  balloon: 30,      // each pre-made balloon
  snackChild: 45,   // snack and sweet table, per child (includes juice and water)
  packChild: 35,    // sweet and snack party pack, per child
  minKids: 10,
  maxKids: 40
};
const STATIONS = [                    // each one is 1 hour for up to 10 children
  "Face painting","Henna","Glitter tattoos & bedazzle","Beading","Tote bag printing",
  "Painting","Arts & crafts and colouring","Fun quick sketches","Games & dance"
];
