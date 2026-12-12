// Static variants of the three implant hero images flagged by the mobile audit.
// Keep the original JPEG as a fallback for large displays.
export const RESPONSIVE_HERO_IMAGES: Record<string, {
  srcSet: string;
  width: number;
  height: number;
}> = Object.fromEntries(
  ["mimosa-spec-implants", "mimosa-implants-guide-3d", "mimosa-implants-conebeam-3d"].map((name) => [
    `/assets/${name}.jpg`,
    {
      srcSet: `/assets/${name}-400.webp 400w, /assets/${name}-800.webp 800w, /assets/${name}.jpg 1376w`,
      width: 1376,
      height: 768,
    },
  ]),
);
