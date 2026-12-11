/** rooms: list of rooms indented by level, each with a small hanging photo */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms">
      <div className="shell">
        <div className="rooms__head">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Rooms, in order of descent.</h2>
          <p className="m-text-5">Four places to sit, listed the way you reach them: from the roof, down the stairs, to the carrels at the bottom.</p>
        </div>
        <ul className="rooms__list" data-8b-items=":scope > .rooms__row">
          <li className="rooms__row">
            <figure className="m-print rooms__print" data-8b-motion="hang">
              <span className="m-print__clip" aria-hidden="true" />
              <span className="m-print__clip" aria-hidden="true" />
              {" "}
              <div className="m-print__sheet">
                <img src="https://images.unsplash.com/photo-1777113310184-140ff530f4dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cm9vZnRvcCUyMHRlcnJhY2UlMjBjaGFpcnMlMjBjaXR5JTIwZXZlbmluZ3xlbnwxfDB8fHwxNzkxMjk1MjE1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="A roof terrace with benches, folded parasols and the city behind a glass rail" width="4080" height="3072" loading="lazy" />
              </div>
            </figure>
            <div className="rooms__body">
              <span className="m-badge-2"><span className="m-badge__swatch" aria-hidden="true" />Level 3</span>
              {" "}
              <h3 className="m-text-6 rooms__name">The Roof</h3>
              <p className="m-text">Benches, a long lunch table and the only place in the building for phone calls. Open from spring to the first frost.</p>
            </div>
          </li>
          <li className="rooms__row">
            <figure className="m-print rooms__print" data-8b-motion="hang">
              <span className="m-print__clip" aria-hidden="true" />
              <span className="m-print__clip" aria-hidden="true" />
              {" "}
              <div className="m-print__sheet">
                <img src="https://images.unsplash.com/photo-1763890965393-1cea435581ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnJpZ2h0JTIwY293b3JraW5nJTIwbG9uZyUyMHRhYmxlfGVufDF8MHx8fDE3OTEyOTU1MTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A man works alone at a long table in a room full of low sunlight" width="4160" height="2773" loading="lazy" />
              </div>
            </figure>
            <div className="rooms__body">
              <span className="m-badge"><span className="m-badge__swatch" aria-hidden="true" />Level 2</span>
              {" "}
              <h3 className="m-text-6 rooms__name">The Long Room</h3>
              <p className="m-text">Forty seats along two oak tables under west windows. Bring headphones; the afternoon light does the rest.</p>
            </div>
          </li>
          <li className="rooms__row">
            <figure className="m-print rooms__print" data-8b-motion="hang">
              <span className="m-print__clip" aria-hidden="true" />
              <span className="m-print__clip" aria-hidden="true" />
              {" "}
              <div className="m-print__sheet">
                <img src="https://images.unsplash.com/photo-1665507299406-5a29d0e7d1df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bG9uZyUyMHdvb2RlbiUyMHRhYmxlJTIwZW1wdHklMjByb29tJTIwd2luZG93fGVufDF8MHx8fDE3OTEyOTUyMTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A pale landing with a wooden rail around the stairwell and two windows" width="6240" height="4160" loading="lazy" />
              </div>
            </figure>
            <div className="rooms__body">
              <span className="m-badge"><span className="m-badge__swatch" aria-hidden="true" />Between levels</span>
              {" "}
              <h3 className="m-text-6 rooms__name">The Stairs</h3>
              <p className="m-text">The landing where you leave your phone and your voice. Lockers, water, and a bench for deciding how far down to go.</p>
            </div>
          </li>
          <li className="rooms__row">
            <figure className="m-print rooms__print" data-8b-motion="hang">
              <span className="m-print__clip" aria-hidden="true" />
              <span className="m-print__clip" aria-hidden="true" />
              {" "}
              <div className="m-print__sheet">
                <img src="https://images.unsplash.com/photo-1637095937545-7d8c1edf4d2b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWNvdXN0aWMlMjBib290aCUyMG9mZmljZXxlbnwxfDB8fHwxNzkxMjk1MjEzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A white study carrel with a desk, a black chair and a round clock" width="6288" height="4338" loading="lazy" />
              </div>
            </figure>
            <div className="rooms__body">
              <span className="m-badge-3"><span className="m-badge__swatch" aria-hidden="true" />Level 1</span>
              {" "}
              <h3 className="m-text-6 rooms__name">The Carrels</h3>
              <p className="m-text">Twenty-two white carrels and six sealed booths. One clock per room, no screens on the walls, nothing to look at but the work.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
