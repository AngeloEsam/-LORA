import type { BrandConfig } from "@/types";

const toTriplet = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export function applyTheme(colors: BrandConfig["colors"]) {
  const root = document.documentElement;
  (Object.keys(colors) as Array<keyof typeof colors>).forEach((k) =>
    root.style.setProperty(`--color-${k}`, toTriplet(colors[k])),
  );
}
