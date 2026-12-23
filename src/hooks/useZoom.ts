import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  zoomAt,
  TAP_SCALE,
  clampView,
  INITIAL_VIEW,
  type Measurements,
  type View,
} from "@/utils/zoom";

const MOVE_THRESHOLD = 8;
const SWIPE_THRESHOLD = 60;

interface Point {
  x: number;
  y: number;
}

interface Gesture {
  point: Point;
  view: View;
  distance: number;
}

interface Options {
  onStep: (direction: number) => boolean;
  onTapOutside: () => void;
}

const distance = ([a, b]: Point[]) => Math.hypot(a.x - b.x, a.y - b.y);
const getPoint = (event: { clientX: number; clientY: number }): Point => ({
  x: event.clientX,
  y: event.clientY,
});

export function useZoom({ onStep, onTapOutside }: Options) {
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const currentView = useRef(INITIAL_VIEW);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture>(null);
  const hasMoved = useRef(false);
  const [frame, setFrame] = useState({ view: INITIAL_VIEW, smooth: false });

  const updateView = (view: View, smooth = false) => {
    if (!stage.current || !photo.current) return;
    const measurements: Measurements = {
      photo: { width: photo.current.offsetWidth, height: photo.current.offsetHeight },
      stage: { width: stage.current.clientWidth, height: stage.current.clientHeight },
    };
    currentView.current = clampView(view, measurements);
    setFrame({ view: currentView.current, smooth });
  };

  const zoomTo = (scale: number, point: Point, smooth = false) => {
    if (!stage.current) return;
    const area = stage.current.getBoundingClientRect();
    const fromCenter = {
      x: point.x - area.left - area.width / 2,
      y: point.y - area.top - area.height / 2,
    };
    updateView(zoomAt(currentView.current, scale, fromCenter), smooth);
  };

  const startGesture = (point: Point) => {
    const points = [...pointers.current.values()];
    gesture.current = {
      point,
      view: currentView.current,
      distance: points.length === 2 ? distance(points) : 0,
    };
  };

  const release = (event: PointerEvent) => {
    if (!pointers.current.delete(event.pointerId)) return;
    const [remaining] = pointers.current.values();
    if (remaining) return startGesture(remaining);

    const { scale, x } = currentView.current;
    if (scale !== 1 || !x) return;
    const stepped = Math.abs(x) > SWIPE_THRESHOLD && onStep(-Math.sign(x));
    updateView(INITIAL_VIEW, !stepped);
  };

  const handleWheel = useRef<(event: WheelEvent) => void>(undefined);
  useEffect(() => {
    handleWheel.current = (event) => {
      event.preventDefault();
      zoomTo(currentView.current.scale * Math.exp(-event.deltaY * 0.002), getPoint(event));
    };
  });
  useEffect(() => {
    const element = stage.current;
    const listen = (event: WheelEvent) => handleWheel.current?.(event);
    element?.addEventListener("wheel", listen, { passive: false });
    return () => element?.removeEventListener("wheel", listen);
  }, []);

  return {
    stage,
    photo,
    ...frame,
    reset: () => updateView(INITIAL_VIEW),
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        if (event.button) return;
        if (!pointers.current.size) hasMoved.current = false;
        pointers.current.set(event.pointerId, getPoint(event));
        event.currentTarget.setPointerCapture(event.pointerId);
        startGesture(getPoint(event));
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        if (!gesture.current || !pointers.current.has(event.pointerId)) return;
        pointers.current.set(event.pointerId, getPoint(event));
        const points = [...pointers.current.values()];
        const { point, view, distance: spread } = gesture.current;

        if (points.length === 2) {
          hasMoved.current = true;
          const [a, b] = points;
          const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          zoomTo((view.scale * distance(points)) / spread, middle);
        } else if (points.length === 1) {
          const dx = event.clientX - point.x;
          const dy = event.clientY - point.y;
          if (!hasMoved.current && Math.hypot(dx, dy) < MOVE_THRESHOLD) return;
          hasMoved.current = true;
          updateView({ ...view, x: view.x + dx, y: view.scale > 1 ? view.y + dy : view.y });
        }
      },
      onPointerUp: release,
      onPointerCancel: release,
      onClick: (event: MouseEvent) => {
        if (hasMoved.current || !photo.current) return;
        const area = photo.current.getBoundingClientRect();
        const { x, y } = getPoint(event);
        const isOnPhoto = x >= area.left && x <= area.right && y >= area.top && y <= area.bottom;
        if (!isOnPhoto) return onTapOutside();
        zoomTo(currentView.current.scale > 1 ? 1 : TAP_SCALE, { x, y }, true);
      },
    },
  };
}
