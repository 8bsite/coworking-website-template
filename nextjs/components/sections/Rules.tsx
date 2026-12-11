import type { CSSProperties } from 'react';

/** rules: three short house rules inside a V-shaped cross-section of bands (animation: scene:rules-dig) */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="rules">
      <div className="shell">
        <div className="rules__head">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Three rules, posted at the stairs.</h2>
          <p className="m-text-5">Each floor has exactly one. They get shorter as you go down.</p>
        </div>
        <div className="rules__stage">
          <div className="rules__strata" aria-hidden="true">
            <div className="rules__row" style={{ '--rules-open': ".66" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".62" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".58" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".54" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".5" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".46" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".42" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".38" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
            <div className="rules__row" style={{ '--rules-open': ".34" } as CSSProperties}>
              <span className="rules__half" />
              <span className="rules__half" />
            </div>
          </div>
          <ol className="rules__list" data-8b-items=":scope > .rules__rule" data-8b-fixed="3">
            <li className="rules__rule">
              <span className="m-badge-2"><span className="m-badge__swatch" aria-hidden="true" />Level 3</span>
              {" "}
              <p className="m-text-6">Talk is fine. Calls go up on the roof.</p>
              <p className="m-text">Meetings, laughter and coffee orders all belong up here.</p>
            </li>
            <li className="rules__rule">
              <span className="m-badge"><span className="m-badge__swatch" aria-hidden="true" />Level 2</span>
              {" "}
              <p className="m-text-6">Whisper, or write it down.</p>
              <p className="m-text">Every desk has a notepad for questions.</p>
            </li>
            <li className="rules__rule">
              <span className="m-badge-3"><span className="m-badge__swatch" aria-hidden="true" />Level 1</span>
              {" "}
              <p className="m-text-6">Phones sleep upstairs.</p>
              <p className="m-text">Lockers wait on the landing.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
