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
    father: "Mr. Deepak Gupta",
    mother: "Mrs. Aruna Gupta",
  },

  bride: {
    fullName: "Shalini",
    firstName: "Shalini",
    /* Add the bride's parents here when you have them. Example: ["Mrs. Name", "Mr. Name"] */
    parents: [],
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
  websiteUrl: "",

  /*
   * Optional custom WhatsApp text. Leave "" for the default message.
   * Tokens: {{groom}} {{bride}} {{url}}
   */
  shareMessage: [
    "With immense joy, we invite you to celebrate the wedding of {{groom}} & {{bride}}.",
    "",
    "Date: 09 February 2027",
    "Venue: Sangam Shree, Satna, Madhya Pradesh.",
    "",
    "Join us for our wedding celebrations and bless us with your presence.",
    "",
    "View our wedding invitation:",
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
      name: "Oli Ceremony",
      date: "Monday, 1 February 2027",
      iso: "2027-02-01",
      time: "Morning",
      venue: "",
      description: "A traditional family ceremony with flowers, diyas, and marigold.",
      mapUrl: "",
      rituals: ["Family Blessing", "Marigold", "Diya"],
    },
    {
      id: "engagement",
      name: "Engagement & Tilak",
      date: "Monday, 1 February 2027",
      iso: "2027-02-01",
      time: "Evening",
      venue: "Shahdol, Madhya Pradesh",
      description: "An evening of engagement and tilak with our families in Shahdol.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Shahdol%2C%20Madhya%20Pradesh",
      rituals: ["Tilak", "Ring Ceremony"],
    },
    {
      id: "mandap",
      name: "Mandap & Matimangar",
      date: "Saturday, 6 February 2027",
      iso: "2027-02-06",
      time: "",
      venue: "",
      description: "The royal red mandap and matimangar, with kalash, roses, and wedding motifs.",
      mapUrl: "",
      rituals: ["Mandap", "Matimangar", "Kalash"],
    },
    {
      id: "mehendi",
      name: "Mehendi Celebration",
      date: "Monday, 8 February 2027",
      iso: "2027-02-08",
      time: "",
      venue: "Pathkind Labs, Jawahar Nagar Gali No. 1, near Kashi Palace, Jawahar Nagar, Satna, Madhya Pradesh 485001",
      description: "Henna, flowers, and music at home in Jawahar Nagar, Satna.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Pathkind%20Labs%2C%20Jawahar%20Nagar%20Gali%20No.%201%2C%20near%20Kashi%20Palace%2C%20Jawahar%20Nagar%2C%20Satna%2C%20Madhya%20Pradesh%20485001",
      rituals: ["Mehendi", "Dholki", "Floral Decor"],
    },
    {
      id: "haldi",
      name: "Haldi Carnival",
      date: "Tuesday, 9 February 2027",
      iso: "2027-02-09",
      time: "Morning",
      venue: "Sangam Shree, GRRQ+V97, Nazirabad, Tighara, Satna, Madhya Pradesh 485001",
      description: "A festive morning of turmeric, marigold, and carnival colour at Sangam Shree.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Sangam%20Shree%2C%20GRRQ%2BV97%2C%20Nazirabad%2C%20Tighara%2C%20Satna%2C%20Madhya%20Pradesh%20485001",
      rituals: ["Haldi", "Marigold", "Carnival"],
    },
    {
      id: "vivah",
      icon: "wedding",
      name: "Shubh Vivah",
      date: "Tuesday, 9 February 2027",
      iso: "2027-02-09",
      time: "",
      venue: "Sangam Shree, GRRQ+V97, Nazirabad, Tighara, Satna, Madhya Pradesh 485001",
      description: "The wedding ceremony at Sangam Shree: varmala, saat phere, the sacred mandap, blessings from the family, and the wedding feast.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Sangam%20Shree%2C%20GRRQ%2BV97%2C%20Nazirabad%2C%20Tighara%2C%20Satna%2C%20Madhya%20Pradesh%20485001",
      rituals: ["Varmala", "Saat Phere", "Sacred Mandap", "Family Blessings", "Pratibhoj"],
    },
  ],

  /*
   * Add one string per name. Example:
   * members: ["Mr. Name & Mrs. Name", "The Sharma Family"]
   */
  families: {
    groom: {
      title: "Family of the Groom",
      members: ["Mr. Deepak Gupta", "Mrs. Aruna Gupta"],
    },
    bride: {
      title: "Family of the Bride",
      members: [],
    },
  },

  venue: {
    name: "Sangam Shree",
    addressLines: [
      "GRRQ+V97, Nazirabad, Tighara",
      "Satna, Madhya Pradesh 485001",
    ],
    /*
     * Directions link, for example:
     * "https://maps.google.com/?q=Your+Venue+Name"
     */
    mapLink: "https://www.google.com/maps/search/?api=1&query=Sangam%20Shree%2C%20GRRQ%2BV97%2C%20Nazirabad%2C%20Tighara%2C%20Satna%2C%20Madhya%20Pradesh%20485001",
    /*
     * Embed URL from Google Maps → Share → Embed a map.
     * Paste either the iframe src URL or the full iframe code.
     */
    mapEmbed: "https://maps.google.com/maps?q=Sangam%20Shree%2C%20GRRQ%2BV97%2C%20Nazirabad%2C%20Tighara%2C%20Satna%2C%20Madhya%20Pradesh%20485001&z=16&output=embed",
    image: "assets/images/venue.svg",
    imageAlt: "Illustrated palace courtyard for the wedding at Sangam Shree, Satna",
  },

  home: {
    name: "Home, Jawahar Nagar",
    addressLines: [
      "Pathkind Labs, Jawahar Nagar Gali No. 1,",
      "near Kashi Palace, Jawahar Nagar,",
      "Satna, Madhya Pradesh 485001",
    ],
    mapLink: "https://www.google.com/maps/search/?api=1&query=Pathkind%20Labs%2C%20Jawahar%20Nagar%20Gali%20No.%201%2C%20near%20Kashi%20Palace%2C%20Jawahar%20Nagar%2C%20Satna%2C%20Madhya%20Pradesh%20485001",
    mapEmbed: "https://maps.google.com/maps?q=Pathkind%20Labs%2C%20Jawahar%20Nagar%20Gali%20No.%201%2C%20near%20Kashi%20Palace%2C%20Jawahar%20Nagar%2C%20Satna%2C%20Madhya%20Pradesh%20485001&z=16&output=embed",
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
