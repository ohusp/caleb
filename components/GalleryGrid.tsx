"use client";

import { useEffect, useState } from "react";
import { img } from "@/lib/site";
import { IconClose, IconPlus } from "./Icons";

const photos = [
  { file: "DSC_0006-2-scaled.jpg", alt: "Students and staff outside on campus" },
  { file: "tutorial-room-1-scaled.png", alt: "Tutorial room" },
  { file: "pictures-distance-learning-1-scaled.png", alt: "Distance learning session" },
  { file: "DJI_0085-scaled.jpg", alt: "Aerial view of Caleb University" },
  { file: "DJI_0039-1-scaled.jpg", alt: "Campus grounds from above" },
];

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (active === null) return;
      if (event.key === "ArrowRight") setActive((value) => (value === null ? value : (value + 1) % photos.length));
      if (event.key === "ArrowLeft") {
        setActive((value) => (value === null ? value : (value - 1 + photos.length) % photos.length));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const current = active === null ? null : photos[active];

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.file}
            type="button"
            className="gallery-item"
            aria-label={photo.alt}
            onClick={() => setActive(index)}
          >
            <img src={img(photo.file)} alt={photo.alt} />
            <span>
              <IconPlus />
            </span>
          </button>
        ))}
      </div>
      {current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.alt} onClick={() => setActive(null)}>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}>
            <IconClose />
          </button>
          <img src={img(current.file)} alt={current.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      ) : null}
    </>
  );
}
