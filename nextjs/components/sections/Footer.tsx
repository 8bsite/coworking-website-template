import type { CSSProperties } from 'react';

/** footer: tagline with address, links, wordmark, copyright and the Design: 8B credit, hours line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="shell">
        <div className="footer__top">
          <p className="m-text">A workspace built in layers of quiet.<br />14 Wren Yard, Leeds.</p>
          <nav className="footer__links" aria-label="Footer">
            <a className="m-link" href="#depths">Depths</a>
            {" "}
            <a className="m-link" href="#rooms">Rooms</a>
            {" "}
            <a className="m-link" href="#plans">Plans</a>
            {" "}
            <a className="m-link" href="#visit">Visit</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@isoline.example">Email us</a>
          </nav>
        </div>
        <p className="footer__word" style={{ '--len': "7" } as CSSProperties} aria-hidden="true">Isoline</p>
        <div className="footer__fine m-text-4">
          <span>© 2026 Isoline Workrooms Ltd. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          {" "}
          <span>Weekdays 7:30 to 21:00</span>
        </div>
      </div>
    </footer>
  );
}
