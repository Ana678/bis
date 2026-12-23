import { useCallback, useRef, type PointerEvent, type RefObject } from "react";
import { getScrollBehavior } from "@/utils/motion";

const DRAG_THRESHOLD = 6;
const SWIPE_THRESHOLD = 50;
const SNAP_DURATION = 450;

interface Options {
  track: RefObject<HTMLDivElement | null>;
  total: number;
  draggingClass: string;
  onPhotoChange: (photo: number) => void;
}

export function useGallery({ track, total, draggingClass, onPhotoChange }: Options) {
  const dragStart = useRef<{ x: number; scroll: number; photo: number }>(null);
  const hasDragged = useRef(false);

  const getVisiblePhoto = () => {
    const element = track.current;
    return element?.clientWidth ? Math.round(element.scrollLeft / element.clientWidth) : 0;
  };

  const goTo = useCallback(
    (photo: number, behavior: ScrollBehavior = getScrollBehavior()) => {
      const element = track.current;
      element?.scrollTo({ left: photo * element.clientWidth, behavior });
    },
    [track],
  );

  const release = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start || !hasDragged.current) return;
    const dx = event.clientX - start.x;
    const target = Math.abs(dx) > SWIPE_THRESHOLD ? start.photo - Math.sign(dx) : start.photo;
    goTo(Math.max(0, Math.min(total - 1, target)));
    const element = event.currentTarget;
    setTimeout(() => element.classList.remove(draggingClass), SNAP_DURATION);
  };

  return {
    goTo,
    wasDragged: () => hasDragged.current,
    handlers: {
      onScroll: () => onPhotoChange(getVisiblePhoto()),
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        hasDragged.current = false;
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        dragStart.current = {
          x: event.clientX,
          scroll: event.currentTarget.scrollLeft,
          photo: getVisiblePhoto(),
        };
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        if (!dragStart.current) return;
        const element = event.currentTarget;
        const dx = event.clientX - dragStart.current.x;
        if (!hasDragged.current && Math.abs(dx) > DRAG_THRESHOLD) {
          hasDragged.current = true;
          element.setPointerCapture(event.pointerId);
          element.classList.add(draggingClass);
        }
        if (hasDragged.current) element.scrollLeft = dragStart.current.scroll - dx;
      },
      onPointerUp: release,
      onPointerCancel: release,
    },
  };
}
