import { destinations } from "./data";

export function destinationImage(slug: string) {
  return `/images/${slug}.jpg`;
}

export function packageImage(destinationId: string) {
  const dest = destinations.find((d) => d.id === destinationId);
  return dest ? `/images/${dest.slug}.jpg` : "/images/hero.jpg";
}

export const HERO_IMAGE = "/images/hero.jpg";
export const ABOUT_IMAGE = "/images/about.jpg";
export const PAGE_HERO_IMAGE = "/images/pagehero.jpg";
