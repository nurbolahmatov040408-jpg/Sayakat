import { Palette, Camera, Landmark, Mountain } from 'lucide-react';
import type { Theme } from '@/data/routes';

export const themeIcons: Record<Theme, typeof Palette> = {
  ethno: Palette,
  photo: Camera,
  history: Landmark,
  trek: Mountain,
};
