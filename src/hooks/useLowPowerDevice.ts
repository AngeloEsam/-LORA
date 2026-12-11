type NavExtras = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** True when the hero should skip WebGL and use the static image (small screen, weak device, data saver). */
export function isLowPowerDevice(): boolean {
  if (typeof window === "undefined") return true;
  const nav = navigator as NavExtras;
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    (nav.hardwareConcurrency ?? 8) <= 4 ||
    (nav.deviceMemory ?? 8) <= 4 ||
    nav.connection?.saveData === true
  );
}
