/**
 * WEDDING CONFIGURATION
 * ---------------------
 * This is the only file you need to edit for wedding details.
 * Change the values below, save, and refresh the page.
 *
 * Leave a value as "" when it is not ready yet.
 * The website will show a graceful placeholder instead of inventing details.
 *
 * DATE FORMAT
 * -----------
 * weddingDate accepts a local date and time WITHOUT a timezone suffix:
 *   "2026-12-18T19:00:00"  →  18 December 2026, 7:00 PM in the visitor's local time
 * For a countdown that matches your evening, include the time.
 * A date alone ("2026-12-18") counts down to 12:00 AM on that day.
 *
 * Optional dateLabel replaces the scratch-card wording
 * (for example "Friday, 18 December 2026").
 * Optional weddingTimeLabel replaces the time line
 * (for example "Seven in the evening").
 */

window.WEDDING_CONFIG = {
  groom: {
    fullName: "Deepesh",
    firstName: "Deepesh",
    father: "Mr. Deepak Prakash Gupta",
    mother: "Mrs. Aruna Gupta",
    grandparents: "Late Shri Shatrughn Prasad & Mrs. Sumitra Devi Gupta",
  },

  bride: {
    fullName: "Shalini",
    firstName: "Shalini",
    parents: ["Mr. Mahesh Prasad ", "Mrs. Usha Gupta"],
    grandparents: "Late Shri Nandlal & Late Shrimati Vishaliya Gupta",
    place: "Shahdol, Madhya Pradesh",
  },

  /* Example: "2026-12-18T19:00:00" */
  weddingDate: "2027-02-09",
  dateLabel: "Tuesday, 9 February 2027",
  weddingTimeLabel: "",

  /*
   * Public link used in the WhatsApp message.
   * Leave "" to use the address of the page the guest is viewing
   * (this is what you want after publishing on GitHub Pages).
   */
  websiteUrl: "https://deepeshshalini.github.io/deepesh-shalini-invitation/",

  /*
   * Optional custom WhatsApp text. Leave "" for the default message.
   * Tokens: {{groom}} {{bride}} {{url}}
   */
  shareMessage: [
    "❤️ You are warmly invited to the wedding of {{groom}} & {{bride}} 💍",
    "",
    "📅 Tuesday, 09 February 2027",
    "📍 Sangam Shri Palace, Satna",
    "",
    "Your blessings are our greatest gift 🙏",
    "Come celebrate forever with us ✨",
    "",
    "💌 Open the invitation",
    "{{url}}",
  ].join("\n"),

  music: {
    src: "",
    title: "Tum Prem Ho, Preet Ho, Manmeet Ho Radhe",
    youtube: "Feoea8FQTI0",
  },

  /*
   * Couple portrait.
   * Replace couple.svg with your photograph, then point this path at it,
   * for example "assets/images/couple.jpg".
   */
  coupleImage: "assets/images/couple.jpg",
  coupleImageAlt: "Deepesh and Shalini",

  events: [
    {
      id: "oli",
      name: "Oli & Tilak",
      date: "Monday, 1 February 2027",
      iso: "2027-02-01",
      time: "Oli and Tilak together at noon",
      venue: "Shahdol, Madhya Pradesh",
      description: "With joy, we invite you to celebrate Oli and Tilak with us at noon in Shahdol.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Shahdol%2C%20Madhya%20Pradesh",
      rituals: ["Oli", "Tilak"],
    },
    {
      id: "engagement",
      name: "Engagement & Sangeet",
      date: "Monday, 1 February 2027",
      iso: "2027-02-01",
      time: "Engagement and Sangeet together in the evening",
      venue: "Shahdol, Madhya Pradesh",
      description: "Please join us in Shahdol for our Engagement and Sangeet together in the evening.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Shahdol%2C%20Madhya%20Pradesh",
      rituals: ["Engagement", "Sangeet"],
    },
    {
      id: "mandap",
      name: "Mandapachhadan & Matikapujan",
      date: "Monday, 8 February 2027",
      iso: "2027-02-08",
      time: "Mandapachhadan and Matikapujan together",
      venue: "At Home",
      description: "We invite you home for Mandapachhadan and Matikapujan. Kindly join us dressed in red.",
      dressCode: "Red",
      dressColors: ["#c1121f"],
      mapUrl: "https://maps.app.goo.gl/qZJ3Dxa8a9wg5P9T7",
      rituals: ["Mandapachhadan", "Matikapujan"],
    },
    {
      id: "mehendi",
      name: "Mehndi",
      date: "Monday, 8 February 2027",
      iso: "2027-02-08",
      time: "Mehndi at home at 7:00 in the evening",
      venue: "At Home",
      description: "Join us at home in the evening for Mehndi. We request you to grace the occasion in green.",
      dressCode: "Green",
      dressColors: ["#1b7a3a"],
      mapUrl: "https://maps.app.goo.gl/qZJ3Dxa8a9wg5P9T7",
      rituals: ["Mehndi"],
    },
    {
      id: "haldi",
      name: "Haldi Carnival",
      date: "Tuesday, 9 February 2027",
      iso: "2027-02-09",
      time: "Haldi Carnival at noon at Sangam Shri Palace.",
      venue: "Satna (M.P.)",
      description: "Come celebrate the Haldi Carnival with us at noon at Sangam Shri Palace. Please join us in lavender, sky blue, and white.",
      dressCode: "Lavender, Sky Blue & White",
      dressColors: ["#c4b5fd", "#7dd3fc", "#ffffff"],
      mapUrl: "https://maps.app.goo.gl/EAn91hkPRm2m6JYNA",
      rituals: ["Haldi"],
    },
    {
      id: "vivah",
      icon: "wedding",
      name: "Shubh Vivah & Pritibhoj",
      date: "Tuesday, 9 February 2027",
      iso: "2027-02-09",
      time: "7:00 PM onwards",
      venue: "Sangam Shri Palace, Satna (M.P.)",
      description: "We request you to bless Deepesh and Shalini at their Shubh Vivah and Pritibhoj. The baraat leaves Sangam Shri Palace, Satna at 7:00 PM and returns to Sangam Shri Palace, Satna.",
      mapUrl: "https://maps.app.goo.gl/EAn91hkPRm2m6JYNA",
      rituals: ["Shubh Vivah", "Pritibhoj", "Baraat"],
    },
    {
      id: "vadhu",
      name: "Vadhu Pravesh",
      date: "Wednesday, 10 February 2027",
      iso: "2027-02-10",
      time: "Vadhu Pravesh, the bride's ceremonial homecoming.",
      venue: "-",
      description: "We welcome you to Vadhu Pravesh as the bride is received home. Your blessings will grace this new beginning.",
      mapUrl: "",
      rituals: ["Vadhu Pravesh"],
    },
  ],

  /*
   * Add one string per name. Example:
   * members: ["Mr. Name & Mrs. Name", "The Sharma Family"]
   */
  families: {
    groom: {
      title: "Family of the Groom",
      members: ["Mr. Deepak Prakash Gupta", "Mrs. Aruna Gupta"],
    },
    bride: {
      title: "Family of the Bride",
      members: ["Mr. Mahesh Prasad", "Mrs. Usha Gupta"],
    },
  },

  venue: {
    name: "Sangam Shri Palace",
    addressLines: [
      "Dilaura Bypass Road",
      "Satna, Madhya Pradesh",
    ],
    /*
     * Directions link, for example:
     * "https://maps.google.com/?q=Your+Venue+Name"
     */
    mapLink: "https://www.google.com/maps/search/?api=1&query=Sangam%20Shri%20Palace%2C%20Dilaura%20Bypass%20Road%2C%20Satna%2C%20Madhya%20Pradesh",
    /*
     * Embed URL from Google Maps → Share → Embed a map.
     * Paste either the iframe src URL or the full iframe code.
     */
    mapEmbed: "https://maps.google.com/maps?q=Sangam%20Shri%20Palace%2C%20Dilaura%20Bypass%20Road%2C%20Satna%2C%20Madhya%20Pradesh&z=16&output=embed",
    image: "assets/images/venue.svg",
    imageAlt: "Illustrated palace courtyard for the wedding at Sangam Shri Palace, Satna",
  },

  home: {
    label: "Residence",
    name: "Jawahar Nagar",
    addressLines: [
      "Jawahar Nagar, Gali No. 1,",
      "near Kashi Palace, Satna (M.P.)",
      "Mob. 9713903965, 7987299533",
    ],
    mapLink: "https://maps.app.goo.gl/qZJ3Dxa8a9wg5P9T7",
    mapEmbed: "https://maps.google.com/maps?q=24.5646226,80.8220712&z=17&output=embed",
  },

  /*
   * Replace these illustrations with your photographs.
   * Keep the same shape in this list: { src, alt, caption }.
   * caption is optional and appears in the lightbox.
   */
  gallery: [
    {
      src: "assets/images/gallery-1.svg",
      alt: "Placeholder for the groom photograph",
      caption: "Replace this illustration with the groom photograph in config.js",
    },
    {
      src: "assets/images/gallery-2.svg",
      alt: "Placeholder for the bride photograph",
      caption: "Replace this illustration with the bride photograph in config.js",
    },
    {
      src: "assets/images/gallery-3.svg",
      alt: "Placeholder for the couple photograph",
      caption: "Replace this illustration with the couple photograph in config.js",
    },
    {
      src: "assets/images/gallery-4.svg",
      alt: "Placeholder for a family photograph",
      caption: "Replace this illustration with a family photograph in config.js",
    },
    {
      src: "assets/images/gallery-5.svg",
      alt: "Placeholder for an engagement photograph",
      caption: "Replace this illustration with an engagement photograph in config.js",
    },
    {
      src: "assets/images/gallery-6.svg",
      alt: "Placeholder for a wedding photograph",
      caption: "Replace this illustration with a wedding photograph in config.js",
    },
  ],
};
