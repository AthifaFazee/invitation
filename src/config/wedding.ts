/**
 * KINGDOM OF NIKAH - CENTRAL WEDDING CONFIGURATION
 * 
 * Edit this file to customize all couple details, schedule, venue,
 * and invitation wording without touching the 3D or game code.
 */

export const WEDDING_CONFIG = {
  // Couple Information
  couple: {
    groom: "Groom",
    bride: "Bride",
    combinedTitle: "Bride & Groom",
    tagline: "Together Forever in Faith, Love & Light",
    welcomeGreeting: "In the name of Allah, the Most Gracious, the Most Merciful",
    subheading: "Request the honour of your presence at the celebration of their holy union",
  },

  // Key Dates and Times (Placeholders as specified)
  schedule: {
    weddingDate: "DATE TO BE ANNOUNCED",
    nikahTime: "TIME TO BE ANNOUNCED",
    receptionTime: "TIME TO BE ANNOUNCED",
    rsvpDeadline: "RSVP DEADLINE TO BE ANNOUNCED",
  },

  // Venue Details
  venue: {
    name: "VENUE TO BE ANNOUNCED",
    hallName: "The Royal Crystal Palace",
    address: "PALACE ADDRESS TO BE ANNOUNCED",
    cityAndCountry: "CITY, COUNTRY",
    googleMapsUrl: "https://maps.google.com",
    valetParkingAvailable: true,
  },

  // Ceremony Details
  ceremony: {
    title: "The Holy Nikah Ceremony",
    description:
      "Join us as we witness the sacred covenant of Nikah, celebrated with prayers, love, and traditional Muslim hospitality.",
    dressCode: "Modest Formal / Traditional Royal Attire (Emerald, Gold, Champagne, Ivory)",
    photographyNote: "Kindly respect our privacy and refrain from flash photography during religious prayers.",
  },

  // Reception Details
  reception: {
    title: "Royal Banquet & Celebration",
    description:
      "An enchanting celebration of heartfelt du'as, exquisite culinary banquet, and celebration in our sunlit royal palace.",
  },

  // RSVP Configuration
  rsvp: {
    // Set to true if a Supabase or Firebase backend is hooked up
    isBackendConnected: false,
    backendProvider: "Demo Front-end (Local Session Only)" as "Demo Front-end (Local Session Only)" | "Firebase" | "Supabase",
    // Leave blank or false if not yet provided
    whatsappPhoneNumber: "", // e.g. "+1234567890" (hidden if empty)
    maxGuestsPerParty: 6,
  },

  // Contact & Social
  contact: {
    inquiriesEmail: "wedding-contact-placeholder@example.com",
    inquiriesPhone: "+1 (555) 019-2834",
  }
};
