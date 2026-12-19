// =====================================================================
// RESTAURANT SETTINGS — change name, address, phone, hours, prices here
// =====================================================================

export const SITE = {
  name: "Holloway",
  fullName: "Holloway American Grill",
  tagline: "Wood-fired American classics since 1998",
  phone: "(212) 555-0148",
  email: "hello@hollowaygrill.com",
  address: "214 Mercer Street, New York, NY 10012",
  // Text used for the Google map on the contact page
  mapQuery: "SoHo, New York, NY",
  currency: "USD",
  taxRate: 0.08875, // NYC sales tax
  deliveryFee: 4.99,
  freeDeliveryOver: 60,
  hours: [
    { days: "Monday – Thursday", time: "12:00 PM – 10:00 PM" },
    { days: "Friday – Saturday", time: "12:00 PM – 11:30 PM" },
    { days: "Sunday", time: "11:00 AM – 9:00 PM" },
  ],
  // Times shown in the reservation and pickup dropdowns
  timeSlots: [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
};

export function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: SITE.currency }).format(value);
}
