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

/**
 * Approved, verified contact information only.
 * Leave optional contact fields undefined until verified details are provided.
 * Do not invent phone numbers, email addresses, WhatsApp numbers, or street addresses.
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
