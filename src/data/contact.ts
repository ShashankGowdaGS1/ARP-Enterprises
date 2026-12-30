export interface OfficeInfo {
  city: string;
  state: string;
  address?: string;
  mapUrl?: string;
  statusNote: string;
}

export interface VerifiedContactInfo {
  phone?: string;
  phoneHref?: string;
  email?: string;
  whatsapp?: string;
  whatsappHref?: string;
  businessHours?: string;
  offices: readonly OfficeInfo[];
}

export interface ContactChannelAvailability {
  phone: boolean;
  whatsapp: boolean;
  email: boolean;
  anyDirect: boolean;
}

/**
 * Approved, verified public contact information only.
 *
 * Explicitly approved for public display:
 * - Mobile / Call: +91 78999 98079
 * - WhatsApp: +91 78999 98079
 * - Business contact hours: 8:00 AM to 10:00 PM IST (365 days a year)
 * - Mudigere Head Office: PB Road, Near BJP Office, Mudigere, Karnataka, India.
 * - Bengaluru Branch Office: JP Nagar 9th Phase, Bengaluru, Karnataka, India.
 *
 * Still pending approval (MUST stay undefined — do NOT expose):
 * - Email address (pending approval)
 * - PIN codes, door numbers, and precise map coordinates
 */
export const ARP_CONTACT: VerifiedContactInfo = {
  phone: "+91 78999 98079",
  phoneHref: "tel:+917899998079",
  whatsapp: "+91 78999 98079",
  whatsappHref: "https://wa.me/917899998079",
  businessHours: "8:00 AM to 10:00 PM IST (365 days a year)",
  offices: [
    {
      city: "Mudigere",
      state: "Karnataka",
      address: "PB Road, Near BJP Office, Mudigere, Karnataka, India.",
      statusNote: "Head Office · PB Road, Near BJP Office",
    },
    {
      city: "Bengaluru",
      state: "Karnataka",
      address: "JP Nagar 9th Phase, Bengaluru, Karnataka, India.",
      statusNote: "Branch Office · JP Nagar 9th Phase",
    },
  ],
};

export function getContactChannelAvailability(
  contact: VerifiedContactInfo = ARP_CONTACT,
): ContactChannelAvailability {
  const phone = Boolean(contact.phone && contact.phoneHref);
  const whatsapp = Boolean(contact.whatsapp && contact.whatsappHref);
  const email = Boolean(contact.email);
  return {
    phone,
    whatsapp,
    email,
    anyDirect: phone || whatsapp || email,
  };
}
