'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const CAPTIONS = [
  {
    a: 0,
    b: 0.22,
    eyebrow: 'Cardiff Catering Company',
    heading: 'Great food, Excellent service & Good times',
    body: 'Cardiff Catering Company is your go-to caterer in Cardiff, UK. We are passionate about using fresh, local ingredients to create mouth-watering dishes for any event or occasion.',
  },
  {
    a: 0.22,
    b: 0.45,
    heading: 'Fire, smoke, and a proper sear.',
    body: 'Our wood-fired oven and open grill do the heavy lifting on the day.',
  },
  {
    a: 0.45,
    b: 0.68,
    heading: 'Every plate, considered.',
    body: 'Fresh, local ingredients prepared with care, not shortcuts.',
  },
  {
    a: 0.68,
    b: 0.9,
    heading: 'Ten years of feeding Cardiff well.',
    body: 'Family-run, from weddings to work dos and everything between.',
  },
  {
    a: 0.9,
    b: 1.01,
    heading: 'Ready to make it yours?',
    cta: true,
  },
];

// Scroll progress over which the end frame (gravy pour) fades in over the video.
const END_FADE = [0.9, 0.97];

export default function ScrollCookHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const progRef = useRef(null);
  const hintRef = useRef(null);
  const endRef = useRef(null);
  const captionRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const bgVideo = bgVideoRef.current;
    if (!section || !video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Below 900px the blurred backdrop video isn't shown at all (see .cook-video-bg
    // in globals.css) — skip loading/driving it there so a phone isn't decoding two
    // full video streams at once, which was starving the visible one and making it
    // look choppy/low quality.
    const useBgVideo = window.matchMedia('(min-width: 900px)').matches;
    captionRefs.current[0]?.classList.add('on');

    if (reduceMotion) {
      video.play().catch(() => {});
      if (useBgVideo) bgVideo?.play().catch(() => {});
      return;
    }

    let duration = 0;
    let lastSeek = -1;
    let cur = 0;
    let tgt = 0;
    let raf;

    function onMeta() {
      duration = video.duration || 0;
      video.play().then(() => video.pause()).catch(() => {});
      if (useBgVideo) bgVideo?.play().then(() => bgVideo.pause()).catch(() => {});
    }
    if (video.readyState >= 1) {
      onMeta();
    } else {
      video.addEventListener('loadedmetadata', onMeta);
    }

    function loop() {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      tgt = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      cur += (tgt - cur) * 0.14;
      if (Math.abs(tgt - cur) < 0.0008) cur = tgt;

      if (duration && Math.abs(cur * duration - lastSeek) > 0.04) {
        lastSeek = cur * duration;
        try {
          video.currentTime = lastSeek;
          if (useBgVideo && bgVideo) bgVideo.currentTime = lastSeek;
        } catch {
          // seeking can throw if the video isn't ready yet; ignore and retry next frame
        }
      }

      if (progRef.current) progRef.current.style.height = `${cur * 100}%`;
      // Last frame: the gravy-pouring photo fades in over the end of the video.
      if (endRef.current) endRef.current.style.opacity = Math.min(1, Math.max(0, (cur - END_FADE[0]) / (END_FADE[1] - END_FADE[0])));
      if (hintRef.current) hintRef.current.style.opacity = tgt < 0.03 ? 1 : 0;
      captionRefs.current.forEach((el, i) => {
        if (!el) return;
        const { a, b } = CAPTIONS[i];
        el.classList.toggle('on', tgt >= a && tgt < b);
      });

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener('loadedmetadata', onMeta);
    };
  }, []);

  return (
    <section id="cook" className="cook-hero" aria-label="Cardiff Catering Company, scroll to play" ref={sectionRef}>
      <div className="cook-pin">
        <video
          ref={bgVideoRef}
          className="cook-video-bg"
          src="/videos/hero-cook-bg.mp4"
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="cook-scrim" />
        <div className="cook-stage">
          <div className="cook-captions">
            {CAPTIONS.map((c, i) => (
              <div
                key={c.heading}
                ref={(el) => {
                  captionRefs.current[i] = el;
                }}
                className={`sc${i === 0 ? ' on' : ''}`}
              >
                {c.eyebrow && <span className="eyebrow">{c.eyebrow}</span>}
                <h1 className={i === 0 ? undefined : 'cook-h2'}>{c.heading}</h1>
                {c.body && <p className="tagline">{c.body}</p>}
                {c.cta && (
                  <div className="cta-row">
                    <Link className="btn on-dark" href="#contact">Book your event</Link>
                    <Link className="btn cream" href="#menu">
                      View the finger buffet menus
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="cook-video-box">
            <video
              ref={videoRef}
              className="cook-video"
              src="/videos/hero-cook-hq.mp4"
              poster="/videos/hero-cook-poster.jpg"
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
            />
            <div className="cook-end-frame" ref={endRef} aria-hidden="true">
              <Image src="/gallery/roast-pork-gravy.jpg" alt="" fill quality={90} sizes="(max-width: 899px) 100vw, 400px" />
            </div>
          </div>
        </div>
        <div className="cook-prog" aria-hidden="true"><i ref={progRef} /></div>
        <div className="cook-hint" ref={hintRef}>Scroll</div>
      </div>
    </section>
  );
}
