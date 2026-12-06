export interface ClinicResult {
  id: string;
  name: string;
  slug: string;
  phone: string | null;
  rating: number | null;
  reviewCount: number | null;
  imageUrl: string | null;
  place: string | null;
  insurances: string[];
  distanceKm?: number;
  /** Clinic-listed starting price for the treatment being viewed */
  priceFrom?: number | null;
  /** The clinic manages requests itself on AppointPanda */
  claimed?: boolean;
  /** Optional coordinates: place the clinic on the mini map and the results map */
  latitude?: number | null;
  longitude?: number | null;
  /** Optional publicly listed opening hours (Google Places "periods" shape) */
  openingHours?: unknown;
}
