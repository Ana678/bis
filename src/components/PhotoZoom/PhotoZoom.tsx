import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { useDialog } from "@/hooks/useDialog";
import { useZoom } from "@/hooks/useZoom";
import { classNames } from "@/utils/classNames";
import { getPhotoUrl } from "@/utils/photos";
import styles from "./PhotoZoom.module.css";

interface Props {
  name: string;
  photos: string[];
  initial: number;
  onPhotoChange: (photo: number) => void;
  onDismiss: () => void;
}

export function PhotoZoom({ name, photos, initial, onPhotoChange, onDismiss }: Props) {
  const [current, setCurrent] = useState(initial);
  const { ref, close, onClose } = useDialog(onDismiss);

  function step(direction: number) {
    const next = current + direction;
    if (!photos[next]) return false;
    setCurrent(next);
    reset();
    onPhotoChange(next);
    return true;
  }

  const { stage, photo, view, smooth, reset, handlers } = useZoom({
    onStep: step,
    onTapOutside: close,
  });

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  }

  return (
    <dialog
      ref={ref}
      className={styles.zoom}
      aria-label="Foto ampliada"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stage}
        className={classNames(styles.stage, view.scale > 1 && styles.zoomed)}
        {...handlers}
      >
        <img
          ref={photo}
          className={classNames(smooth && styles.smooth)}
          src={getPhotoUrl(photos[current])}
          alt={`${name}, foto ${current + 1}`}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          draggable={false}
        />
      </div>
      <p className={styles.counter} aria-live="polite">
        {photos.length > 1 && `${current + 1} de ${photos.length}`}
      </p>
      <button type="button" className={styles.close} aria-label="Fechar foto" onClick={close}>
        <X size={20} strokeWidth={2.5} aria-hidden />
      </button>
      <button
        type="button"
        className={classNames(styles.side, styles.previous)}
        aria-label="Foto anterior"
        hidden={!photos[current - 1]}
        onClick={() => step(-1)}
      >
        <ArrowLeft size={18} aria-hidden />
      </button>
      <button
        type="button"
        className={classNames(styles.side, styles.next)}
        aria-label="Próxima foto"
        hidden={!photos[current + 1]}
        onClick={() => step(1)}
      >
        <ArrowRight size={18} aria-hidden />
      </button>
    </dialog>
  );
}
