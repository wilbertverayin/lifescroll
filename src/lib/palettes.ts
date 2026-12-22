import type { CSSProperties } from 'react';

export interface Palette {
  outer: string;
  middle: string;
  inner: string;
  ink: string;
}

const INK = '#17130f';
const PAPER = '#fff8ee';

export const palettes: Palette[] = [
  { outer: '#f6c026', middle: '#f29a1f', inner: '#f9dd7a', ink: INK },
  { outer: '#1f4e8c', middle: '#173b6b', inner: '#2f6bb0', ink: PAPER },
  { outer: '#f4a7a0', middle: '#ee7f72', inner: '#fbd3c7', ink: INK },
  { outer: '#2e6b4a', middle: '#214f37', inner: '#3a7a57', ink: PAPER },
  { outer: '#b9c7f0', middle: '#8fa3e3', inner: '#e3e8f9', ink: INK },
  { outer: '#8e2a3e', middle: '#6e1d2e', inner: '#a63a48', ink: PAPER },
  { outer: '#8fd0c1', middle: '#5fb3a3', inner: '#d3ebd9', ink: INK },
  { outer: '#5b3a78', middle: '#43295b', inner: '#6f4a91', ink: PAPER },
];

export function paletteFor(index: number, swapped = false): Palette {
  const palette = palettes[index % palettes.length];
  return swapped ? { ...palette, outer: palette.inner, inner: palette.outer } : palette;
}

export const paletteStyle = (palette: Palette) => ({
  '--outer': palette.outer,
  '--middle': palette.middle,
  '--inner': palette.inner,
  '--on': palette.ink,
}) as CSSProperties;
