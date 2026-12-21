import { LOCATIONS_PART_1 } from "./locations-part1";
import { LOCATIONS_PART_2 } from "./locations-part2";
export type { LocationPageData } from "./locations-hub";
export { LOCATIONS_HUB_META, LOCATIONS_HUB_SECTIONS } from "./locations-hub";

export const ALL_LOCATIONS = [...LOCATIONS_PART_1, ...LOCATIONS_PART_2];

export function getLocationBySlug(slug: string) {
  return ALL_LOCATIONS.find((loc) => loc.slug === slug);
}
