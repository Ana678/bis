import { ZoomIn } from "lucide-react";
import { useState, type RefObject } from "react";
import { PhotoZoom } from "@/components/PhotoZoom/PhotoZoom";
import { useGallery } from "@/hooks/useGallery";
import { getPhotoUrl } from "@/utils/photos";
import styles from "./Gallery.module.css";

interface Props {
  name: string;
  photos: string[];
  current: number;
  onPhotoChange: (photo: number) => void;
  track: RefObject<HTMLDivElement | null>;
}

export function Gallery({ name, photos, current, onPhotoChange, track }: Props) {
  const [zoomed, setZoomed] = useState<number | null>(null);
  const { goTo, wasDragged, handlers } = useGallery({
    track,
    total: photos.length,
    draggingClass: styles.dragging,
    onPhotoChange,
  });

  return (
    <div>
      <div className={styles.photoFrame}>
        <div ref={track} className={styles.track} {...handlers}>
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              aria-label={`Ampliar foto ${i + 1} de ${photos.length}`}
              onClick={() => !wasDragged() && setZoomed(i)}
            >
              <img
                src={getPhotoUrl(photo)}
                alt={`${name}, foto ${i + 1}`}
                width="1024"
                height="1280"
                draggable={false}
              />
            </button>
          ))}
        </div>
        <span className={styles.zoomIcon}>
          <ZoomIn size={18} aria-hidden />
        </span>
      </div>

      {photos.length > 1 && (
        <div className={styles.thumbnails}>
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              aria-pressed={i === current}
              aria-label={`Ver foto ${i + 1}`}
              onClick={() => goTo(i)}
            >
              <img src={getPhotoUrl(photo)} alt="" width="1024" height="1280" />
            </button>
          ))}
        </div>
      )}

      {zoomed !== null && (
        <PhotoZoom
          name={name}
          photos={photos}
          initial={zoomed}
          onPhotoChange={(photo) => goTo(photo, "instant")}
          onDismiss={() => setZoomed(null)}
        />
      )}
    </div>
  );
}
