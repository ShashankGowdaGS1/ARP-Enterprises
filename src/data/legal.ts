/**
 * Centralized approval gate for legal pages.
 * Keep `false` while `/privacy-policy` and `/terms-and-conditions` remain in
 * draft status awaiting legal review and effective-date sign-off.
 * Setting `true` activates footer and form links consistently site-wide.
 */
export const LEGAL_PAGES_APPROVED = false;
