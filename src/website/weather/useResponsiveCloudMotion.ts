import { useEffect } from 'react';
import type { RefObject } from 'react';

/** Settle responsive reflow before paint; animate deliberate artwork choices only. */
export function useResponsiveCloudMotion(
  stage: RefObject<HTMLElement | null>,
  cloud: RefObject<HTMLImageElement | null>,
) {
  useEffect(() => {
    if (!stage.current) return;
    const initial = stage.current.getBoundingClientRect();
    let width = initial.width;
    let height = initial.height;
    const observer = new ResizeObserver(([entry]) => {
      const size = entry.contentRect;
      if (Math.abs(size.width - width) < .1 && Math.abs(size.height - height) < .1) return;
      width = size.width;
      height = size.height;
      // A breakpoint can change the flight corridor while a transition is active.
      // Finish that transition so the old mobile offset cannot clip on desktop.
      for (const animation of cloud.current?.getAnimations() ?? []) animation.finish();
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [stage, cloud]);
}
