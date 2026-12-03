import { useContext } from 'react';
import { MotionContext } from './motionContext';
export function useMotionPreference() {
  const value = useContext(MotionContext);
  if (!value) throw new Error('MotionProvider is required.');
  return value;
}
