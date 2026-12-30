import { useEffect, useRef, useState } from 'react';

// Swipeable, endless strip where the photo in the middle is highlighted.
// The photos are rendered three times; once scrolling stops we jump back,
// unnoticed, to the same photo in the middle copy.
export default function Carousel({ photos, labels, start = 0 }) {
  const count = photos.length;
  const track = useRef(null);
  const settle = useRef(null);
  const activeRef = useRef(count + start);
  const [active, setActive] = useState(count + start);
  const current = active % count;

  const offsetOf = (index) => {
    const slide = track.current.children[index];
    return slide.offsetLeft + slide.offsetWidth / 2 - track.current.clientWidth / 2;
  };

  const select = (index) => {
    activeRef.current = index;
    setActive(index);
  };

  const goTo = (index) => {
    if (!track.current.children[index]) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current.scrollTo({ left: offsetOf(index), behavior: still ? 'auto' : 'smooth' });
  };

  const jumpTo = (index) => {
    const strip = track.current;
    strip.classList.add('jumping');
    strip.scrollLeft = offsetOf(index);
    select(index);
    requestAnimationFrame(() => requestAnimationFrame(() => strip.classList.remove('jumping')));
  };

  useEffect(() => {
    jumpTo(activeRef.current);
    const recentre = () => jumpTo(activeRef.current);
    window.addEventListener('resize', recentre);
    return () => {
      window.removeEventListener('resize', recentre);
      clearTimeout(settle.current);
    };
  }, []);

  const onScroll = () => {
    const distance = (i) => Math.abs(offsetOf(i) - track.current.scrollLeft);
    let nearest = 0;
    for (let i = 1; i < track.current.children.length; i += 1) {
      if (distance(i) < distance(nearest)) nearest = i;
    }
    select(nearest);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const middle = count + (activeRef.current % count);
      if (middle !== activeRef.current) jumpTo(middle);
    }, 160);
  };

  const onKeyDown = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(activeRef.current + step);
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={labels.title}>
      <ul ref={track} className="track" tabIndex={0} onScroll={onScroll} onKeyDown={onKeyDown}>
        {[0, 1, 2].flatMap((copy) =>
          photos.map((photo, i) => {
            const index = copy * count + i;
            return (
              <li
                key={`${copy}-${photo.src}`}
                className={index === active ? 'slide active' : 'slide'}
                style={{ '--ratio': photo.w / photo.h }}
                aria-hidden={copy !== 1}
              >
                <img src={photo.src} alt={labels.alts[i] ?? labels.alt} width={photo.w} height={photo.h} loading="lazy" onClick={() => goTo(index)} />
              </li>
            );
          }),
        )}
      </ul>
      <div className="controls">
        <button type="button" className="arrow" aria-label={labels.previous} onClick={() => goTo(activeRef.current - 1)}>←</button>
        <div className="dots">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className="dot"
              aria-label={`${labels.photo} ${i + 1}`}
              aria-current={i === current}
              onClick={() => goTo(activeRef.current - current + i)}
            />
          ))}
        </div>
        <button type="button" className="arrow" aria-label={labels.next} onClick={() => goTo(activeRef.current + 1)}>→</button>
      </div>
    </div>
  );
}
