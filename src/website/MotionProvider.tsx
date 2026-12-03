import { useContext, useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import { MotionContext } from './motionContext';
import { shouldReduceMotion } from './telephone/conversation';
const query = '(prefers-reduced-motion: reduce)';
function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
function MotionRoot({ children }: { children: ReactNode }) {
  const system = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  const [manual, setManual] = useState(false);
  return <MotionContext value={{ system, still: shouldReduceMotion(system, manual), setManual }}>{children}</MotionContext>;
}
export function MotionProvider({ children }: { children: ReactNode }) {
  const existing = useContext(MotionContext);
  return existing ? children : <MotionRoot>{children}</MotionRoot>;
}
