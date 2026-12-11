/** evenings: list of upcoming events with date, time, title, speaker, place and a Save a seat link (demo: Thursday talks) (animation: scene:evenings-surface) */
export default function Evenings() {
  return (
    <section id="evenings" data-8b-section="evenings">
      <div className="shell evenings__head">
        <div className="evenings__text">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Surfacing, on Thursday evenings.</h2>
          <p className="m-text-5">Once a week the building comes up for air. A member talks for twenty minutes about how they finished something, then the roof opens.</p>
        </div>
        <figure className="m-print evenings__print">
          <span className="m-print__clip" aria-hidden="true" />
          <span className="m-print__clip" aria-hidden="true" />
          {" "}
          <div className="m-print__sheet">
            <img src="https://images.unsplash.com/photo-1655337690778-694dda7f4454?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNtYWxsJTIwYXVkaWVuY2UlMjBsaXN0ZW5pbmclMjB0YWxrfGVufDF8MHx8fDE3OTEyOTUyMTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A small audience in a bright room listens to a talk" width="4240" height="2832" loading="lazy" />
          </div>
        </figure>
      </div>
      <ol className="evenings__list" data-8b-items=":scope > .evenings__row">
        <li className="evenings__row">
          <div className="shell evenings__inner">
            <p className="evenings__date">
              <span className="evenings__day">16 Oct</span>
              <span className="m-text-4">Thursday, 18:30</span>
            </p>
            <div>
              <h3 className="m-text-6 evenings__title">How to end a long book</h3>
              <p className="m-text">Teodor Lund on the last forty pages and the two winters it took to reach them.</p>
            </div>
            <div className="evenings__meta">
              <span className="m-text-4">On the roof</span>
              <a className="m-link" href="#visit">Save a seat</a>
            </div>
          </div>
        </li>
        <li className="evenings__row">
          <div className="shell evenings__inner">
            <p className="evenings__date">
              <span className="evenings__day">23 Oct</span>
              <span className="m-text-4">Thursday, 18:30</span>
            </p>
            <div>
              <h3 className="m-text-6 evenings__title">Silence is a material</h3>
              <p className="m-text">Ines Varga plays the rooms of the building back to us, one recording per floor.</p>
            </div>
            <div className="evenings__meta">
              <span className="m-text-4">Level 3</span>
              <a className="m-link" href="#visit">Save a seat</a>
            </div>
          </div>
        </li>
        <li className="evenings__row">
          <div className="shell evenings__inner">
            <p className="evenings__date">
              <span className="evenings__day">30 Oct</span>
              <span className="m-text-4">Thursday, 18:30</span>
            </p>
            <div>
              <h3 className="m-text-6 evenings__title">A page a day for forty years</h3>
              <p className="m-text">Arun Desai on slowness, dictionaries and the joy of an office without a phone.</p>
            </div>
            <div className="evenings__meta">
              <span className="m-text-4">Level 3</span>
              <a className="m-link" href="#visit">Save a seat</a>
            </div>
          </div>
        </li>
        <li className="evenings__row">
          <div className="shell evenings__inner">
            <p className="evenings__date">
              <span className="evenings__day">6 Nov</span>
              <span className="m-text-4">Thursday, 18:30</span>
            </p>
            <div>
              <h3 className="m-text-6 evenings__title">Drawing without an audience</h3>
              <p className="m-text">Maren Holt shows the sketchbooks behind a picture book nobody saw until it was finished.</p>
            </div>
            <div className="evenings__meta">
              <span className="m-text-4">On the roof</span>
              <a className="m-link" href="#visit">Save a seat</a>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
