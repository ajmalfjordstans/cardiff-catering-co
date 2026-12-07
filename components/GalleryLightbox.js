'use client';

import Image from 'next/image';
import { useRef } from 'react';

export default function GalleryLightbox({ photos }) {
  const dialogRef = useRef(null);
  const imgRef = useRef(null);

  function open(photo) {
    if (imgRef.current) {
      imgRef.current.src = photo.src;
      imgRef.current.alt = photo.alt;
    }
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <div className="gallery-grid">
        {photos.map((p) => (
          <button key={p.src} type="button" className={`photo ${p.area}`} aria-label={`View ${p.alt}`} onClick={() => open(p)}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 860px) 70vw, 45vw" />
          </button>
        ))}
        <div className="gallery-logo">
          <Image src="/logo-crest.svg" alt="" width={120} height={120} aria-hidden="true" />
          <span>Cardiff Catering Company</span>
        </div>
      </div>
      <dialog ref={dialogRef} className="lightbox" aria-label="Image viewer" onClick={(e) => e.target === dialogRef.current && close()}>
        <button type="button" className="lightbox-close" onClick={close}>Close</button>
        {/* Plain img: src is swapped imperatively per click, next/image doesn't suit that. */}
        <img ref={imgRef} alt="" />
      </dialog>
    </>
  );
}
