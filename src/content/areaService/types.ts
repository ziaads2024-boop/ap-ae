// Hand-written local notes for Dubai area + treatment pages
// (/dubai/<area>/<treatment>/). A page with a note here is substantial enough
// to index even before clinics confirm their treatments, because the note
// carries information specific to that area and treatment.

export interface AreaServiceNote {
  /** Area slug from src/content/dubai.ts */
  area: string;
  /** Treatment guide slug from src/content/services.ts */
  service: string;
  /** Title <= 50 chars before " | AppointPanda", e.g. "Invisalign in Mirdif: Clinics & Prices" */
  metaTitle: string;
  /** <= 155 chars */
  metaDescription: string;
  /** 45-70 word direct answer for the top of the page (who, where, typical Dubai cost, what to check) */
  answer: string;
  /** 2-4 paragraphs, 180-320 words in total, specific to this area AND this treatment */
  local: string[];
  /** 3-5 practical points for patients from this area (getting there, timing, what to ask) */
  tips: string[];
  /** 3-4 questions people in this area actually search, with plain answers */
  faqs: { q: string; a: string }[];
}
