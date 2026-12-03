import { createContext } from 'react';
export const MotionContext = createContext<{
  system: boolean; still: boolean; setManual: (value: boolean) => void;
} | null>(null);
