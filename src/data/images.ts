/**
 * Original 3D renders in the brand colors. They show generic, unlabelled products.
 * To use client photography, replace a file or change its import here.
 */
import hero from "@/assets/images/hero/hero.webp";
import cartons from "@/assets/images/graphics/cartons.webp";
import vials from "@/assets/images/graphics/vials.webp";
import capsules from "@/assets/images/graphics/capsules.webp";
import packs from "@/assets/images/graphics/packs.webp";

export const images = {
  hero: { src: hero, width: 2200, height: 1100 },
  cartons: { src: cartons, width: 2000, height: 930 },
  vials: { src: vials, width: 1800, height: 1100 },
  capsules: { src: capsules, width: 1600, height: 800 },
  packs: { src: packs, width: 1600, height: 800 },
} as const;
