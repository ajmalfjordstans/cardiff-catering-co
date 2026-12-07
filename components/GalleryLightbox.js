'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import Reveal from '@/components/Reveal';

// Clustered photo collage; each tile opens the full, uncropped photo in a lightbox.
export default function GalleryLightbox({ photos }) {
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);

  function open(photo) {
    setCurrent(photo);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <Reveal as="div" className="food-plates stagger">
        {photos.map((p) => (
          <button key={p.src} type="button" className={`photo ${p.area}`} aria-label={`View ${p.alt}`} onClick={() => open(p)}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 700px) 60vw, 35vw" />
            <span className="caption">{p.caption}</span>
          </button>
        ))}
      </Reveal>
      <dialog ref={dialogRef} className="lightbox" aria-label="Image viewer" onClick={(e) => e.target === dialogRef.current && close()}>
        <button type="button" className="lightbox-close" onClick={close}>Close</button>
        {/* Plain img: shows the full, uncropped photo at its natural ratio. */}
        {current && <img src={current.src} alt={current.alt} />}
      </dialog>
    </>
  );
}
