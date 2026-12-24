// One smooth curve from 0 to 1. Many stops: with only a few, each change of slope shows as a line.
export const FADE_STOPS = Array.from({ length: 33 }, (_, i) => {
  const at = i / 32;
  return { at, eased: at * at * (3 - 2 * at) };
});
