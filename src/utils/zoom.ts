export interface View {
  scale: number;
  x: number;
  y: number;
}

export interface Measurements {
  photo: { width: number; height: number };
  stage: { width: number; height: number };
}

export const INITIAL_VIEW: View = { scale: 1, x: 0, y: 0 };
export const TAP_SCALE = 2.5;
const MAX_SCALE = 4;

const clamp = (min: number, value: number, max: number) => Math.max(min, Math.min(max, value));

export function clampView(view: View, { photo, stage }: Measurements): View {
  if (view.scale <= 1) return view;
  const slackX = Math.max(0, (photo.width * view.scale - stage.width) / 2);
  const slackY = Math.max(0, (photo.height * view.scale - stage.height) / 2);
  return { ...view, x: clamp(-slackX, view.x, slackX), y: clamp(-slackY, view.y, slackY) };
}

export function zoomAt(view: View, scale: number, point: { x: number; y: number }): View {
  const newScale = clamp(1, scale, MAX_SCALE);
  if (newScale === 1) return INITIAL_VIEW;
  const ratio = newScale / view.scale;
  return {
    scale: newScale,
    x: point.x - (point.x - view.x) * ratio,
    y: point.y - (point.y - view.y) * ratio,
  };
}
