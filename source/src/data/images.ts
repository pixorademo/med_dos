/**
 * Original 3D renders in the brand colors. They show generic, unlabelled products.
 * The full-size originals (hero.webp, vials.webp and so on) stay beside the files used here. The numbered files
 * are the same pictures, cropped to the shape each place shows and saved at three widths, so a phone does not
 * download a desktop picture. Crops from the originals: hero 4:5 (x 1188–2068), vials 4:3 (x 133–1600),
 * cartons 2:1 (x 70–1930); capsules and packs are uncropped 2:1.
 * To use client photography, export the same crops and widths and change the imports here.
 */
import hero440 from "@/assets/images/hero/hero-440.webp";
import hero640 from "@/assets/images/hero/hero-640.webp";
import hero880 from "@/assets/images/hero/hero-880.webp";
import vials480 from "@/assets/images/graphics/vials-480.webp";
import vials800 from "@/assets/images/graphics/vials-800.webp";
import vials1200 from "@/assets/images/graphics/vials-1200.webp";
import cartons720 from "@/assets/images/graphics/cartons-720.webp";
import cartons1120 from "@/assets/images/graphics/cartons-1120.webp";
import cartons1600 from "@/assets/images/graphics/cartons-1600.webp";
import capsules720 from "@/assets/images/graphics/capsules-720.webp";
import capsules1120 from "@/assets/images/graphics/capsules-1120.webp";
import capsules1600 from "@/assets/images/graphics/capsules-1600.webp";
import packs720 from "@/assets/images/graphics/packs-720.webp";
import packs1120 from "@/assets/images/graphics/packs-1120.webp";
import packs1600 from "@/assets/images/graphics/packs-1600.webp";

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/** `files` maps a width in pixels to its file. The largest is the fallback and gives the intrinsic size. */
function responsive(files: Record<number, string>, ratio: number): ResponsiveImage {
  const widths = Object.keys(files).map(Number).sort((a, b) => a - b);
  const largest = widths[widths.length - 1];
  return {
    src: files[largest],
    srcSet: widths.map((w) => `${files[w]} ${w}w`).join(", "),
    width: largest,
    height: Math.round(largest / ratio),
  };
}

export const images = {
  hero: responsive({ 440: hero440, 640: hero640, 880: hero880 }, 4 / 5),
  vials: responsive({ 480: vials480, 800: vials800, 1200: vials1200 }, 4 / 3),
  cartons: responsive({ 720: cartons720, 1120: cartons1120, 1600: cartons1600 }, 2),
  capsules: responsive({ 720: capsules720, 1120: capsules1120, 1600: capsules1600 }, 2),
  packs: responsive({ 720: packs720, 1120: packs1120, 1600: packs1600 }, 2),
};
