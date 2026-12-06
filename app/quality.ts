export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

export function increased(quality: number): number {
  return quality < MAX_QUALITY ? quality + 1 : quality;
}

export function decreased(quality: number): number {
  return quality > MIN_QUALITY ? quality - 1 : quality;
}
