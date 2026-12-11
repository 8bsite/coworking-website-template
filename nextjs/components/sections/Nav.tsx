'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

/** navigation: top bar: wordmark, section links, Book a day button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const show = () => {
    openRef.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const hide = (focusButton: boolean) => {
    openRef.current = false;
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusButton) openButton.current?.focus();
  };

  // Opening moves focus to the first link once the overlay is rendered open.
  useEffect(() => {
    if (open) overlay.current?.querySelector('a')?.focus();
  }, [open]);

  // The bar hides while scrolling down and returns on scrolling up (not while the menu is open).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (openRef.current) { last = y; return; }
      if (y > last + 2 && y > 160) setHidden(true);
      else if (y < last - 2 || y < 80) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(true); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="shell nav__bar">
        <a className="nav__brand" href="#opening" aria-label="Isoline, back to the top">
          {" "}
          <svg className="nav__mark m-well" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <g className="m-well__band" style={{ '--well-d': "0" } as CSSProperties}>
              <path d="M2 50a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': ".4" } as CSSProperties}>
              <path d="M11 42a33 33 0 1 0 66 0a33 33 0 1 0 -66 0Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': ".75" } as CSSProperties}>
              <path d="M21 36a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "1" } as CSSProperties}>
              <path d="M29 32a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z" />
            </g>
          </svg>
          {" "}
          <span>Isoline</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#depths">Depths</a>
          {" "}
          <a className="m-link" href="#day">The day</a>
          {" "}
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#rules">Rules</a>
          {" "}
          <a className="m-link" href="#members">Members</a>
          {" "}
          <a className="m-link" href="#plans">Plans</a>
          {" "}
          <a className="m-link" href="#visit">Visit</a>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#plans">
          <span className="m-btn__label">Book a day</span>
        </a>
        {" "}
        <button className="m-iconbtn nav__menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="nav-overlay" ref={openButton} onClick={show}>
          <span className="m-iconbtn__icon" aria-hidden="true" />
        </button>
      </div>
      <div className="nav__overlay" id="nav-overlay" role="dialog" aria-modal="true" aria-label="Menu" ref={overlay} data-open={open ? '' : undefined} onClick={event => { if ((event.target as Element).closest('a')) hide(false); }}>
        <div className="nav__overlay-top">
          <span className="m-text-6">Isoline</span>
          {" "}
          <button className="m-iconbtn nav__close" type="button" aria-label="Close the menu" onClick={() => hide(true)}>
            <span className="m-iconbtn__icon" aria-hidden="true" />
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          <a href="#depths">Depths</a>
          {" "}
          <a href="#day">The day</a>
          {" "}
          <a href="#rooms">Rooms</a>
          {" "}
          <a href="#rules">Rules</a>
          {" "}
          <a href="#members">Members</a>
          {" "}
          <a href="#plans">Plans</a>
          {" "}
          <a href="#visit">Visit</a>
        </nav>
        {" "}
        <a className="m-btn" href="#plans">
          <span className="m-btn__label">Book a day</span>
        </a>
      </div>
    </header>
  );
}
