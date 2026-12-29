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
 * Approved, verified contact information only.
 * Leave optional contact fields undefined until verified details are provided.
 * Do not invent phone numbers, email addresses, WhatsApp numbers, or street addresses.
 * Do NOT promote draft contact details from `company-profile.ts` until approved.
 */
export const ARP_CONTACT: VerifiedContactInfo = {
  offices: [
    {
      city: "Mudigere",
      state: "Karnataka",
      statusNote: "Verified office address pending publication.",
    },
    {
      city: "Bengaluru",
      state: "Karnataka",
      statusNote: "Verified office address pending publication.",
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
