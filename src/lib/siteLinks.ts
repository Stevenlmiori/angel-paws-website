/** Shared external links (forms, docs, news, social). */

export const ANGEL_PAWS_FACEBOOK_URL =
  process.env.NEXT_PUBLIC_ANGEL_PAWS_FACEBOOK_URL?.trim() ||
  "https://www.facebook.com/profile.php?id=100016022499126";

/** Public Instagram account Debbie opened in November 2026. */
export const ANGEL_PAWS_INSTAGRAM_URL =
  "https://www.instagram.com/angelpawspettherapy/";

/** Primary inbox for general contact and visit follow-up. */
export const CONTACT_EMAIL = "angelpawshouston@gmail.com";

/**
 * Zelle tag decoded from Debbie’s December 2026 QR.
 * Banks show the recipient as ANGELS PAWS PET THERAPY.
 */
export const ZELLE_TAG = "angelpaws";
export const ZELLE_RECIPIENT_NAME = "ANGELS PAWS PET THERAPY";

/** @deprecated Use CONTACT_EMAIL */
export const VISITATION_REQUEST_EMAIL = CONTACT_EMAIL;

/** Google Form — structured facility visit requests (opens in new tab). */
export const VISITATION_REQUEST_FORM_URL =
  "https://forms.gle/mJb8L4MjjTgs58oK8";

/** How to become involved / participant overview (same public Google Doc). */
export const HOW_TO_BECOME_INVOLVED_DOC_URL =
  "https://docs.google.com/document/d/1cbR9C-QVtEZL46k6Vqlyq4ZUIUMCSDHx/edit?usp=sharing&ouid=116763330466713943515&rtpof=true&sd=true";

/** Board member bios (Debbie maintains; advisory roster in progress). */
export const BOARD_MEMBERS_BIO_DOC_URL =
  "https://docs.google.com/document/d/1nHAFHNsN4uBpijR_fZNnOCo8loeFYkQi/edit?usp=sharing&ouid=116763330466713943515&rtpof=true&sd=true";

export const KHOU_FLOOD_COVERAGE =
  "https://www.khou.com/article/news/local/houston-therapy-dogs-kerville-floods/285-5159be1b-21ae-4946-932d-fe1cd397647e";
