/** Phones, tablets and narrow windows get lighter effects. app/effects.css uses the same line. */
export const isLight = () => window.matchMedia("(pointer: coarse), (max-width: 49.99rem)").matches;
