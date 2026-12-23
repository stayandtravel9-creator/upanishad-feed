import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { c } from '../theme';

type P = { size?: number; color?: string; filled?: boolean };
const base = (size: number) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const });
const stroke = (color: string) => ({ stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });

export const BookmarkIcon = ({ size = 20, color = c.accent, filled }: P) => (
  <Svg {...base(size)}><Path d="M6 3h12v18l-6-4-6 4z" {...stroke(color)} fill={filled ? color : 'none'} /></Svg>
);
export const ShareIcon = ({ size = 20, color = c.ink }: P) => (
  <Svg {...base(size)}><Path d="M12 15V4M8 8l4-4 4 4M4 14v6h16v-6" {...stroke(color)} /></Svg>
);
export const FlagIcon = ({ size = 20, color = c.muted }: P) => (
  <Svg {...base(size)}><Path d="M5 21V4M5 4h11l-2 4 2 4H5" {...stroke(color)} /></Svg>
);
export const PencilIcon = ({ size = 20, color = c.accent }: P) => (
  <Svg {...base(size)}><Path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" {...stroke(color)} /></Svg>
);
export const BackIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}><Path d="M15 5l-7 7 7 7" {...stroke(color)} /></Svg>
);
export const GearIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}>
    <Circle cx="12" cy="12" r="3" {...stroke(color)} />
    <Path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" {...stroke(color)} />
  </Svg>
);
export const CheckIcon = ({ size = 20, color = c.accent }: P) => (
  <Svg {...base(size)}><Path d="M5 12l5 5 9-10" {...stroke(color)} /></Svg>
);
export const SitIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}>
    <Circle cx="12" cy="12" r="9" {...stroke(color)} />
    <Circle cx="12" cy="12" r="3.5" {...stroke(color)} />
  </Svg>
);
export const BookIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}><Path d="M12 6c-2-1.6-5-2-8-1.5v13c3-.5 6-.1 8 1.5 2-1.6 5-2 8-1.5v-13c-3-.5-6-.1-8 1.5zM12 6v13" {...stroke(color)} /></Svg>
);
export const SoundIcon = ({ size = 22, color = c.text, off }: P & { off?: boolean }) => (
  <Svg {...base(size)}>
    <Path d="M4 10v4h3l5 4V6l-5 4z" {...stroke(color)} />
    {off ? <Path d="M16 9.5l5 5M21 9.5l-5 5" {...stroke(color)} /> : <Path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" {...stroke(color)} />}
  </Svg>
);
export const StarIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}><Path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7zM18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" {...stroke(color)} /></Svg>
);
export const PersonIcon = ({ size = 22, color = c.text }: P) => (
  <Svg {...base(size)}><Path d="M12 11.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM5 20c1-4 4-6 7-6s6 2 7 6" {...stroke(color)} /></Svg>
);
