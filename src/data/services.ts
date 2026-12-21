import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
export type { ServicePageData } from "./services-hub";
export { SERVICES_HUB_META, SERVICES_HUB_SECTIONS } from "./services-hub";

export const ALL_SERVICES = [...SERVICES_PART_1, ...SERVICES_PART_2];

export function getServiceBySlug(slug: string) {
  return ALL_SERVICES.find((service) => service.slug === slug);
}
