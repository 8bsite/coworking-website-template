/** made: table of works members finished, each with a small stepped colour swatch */
export default function Made() {
  return (
    <section id="made" data-8b-section="made">
      <div className="shell">
        <div className="made__head">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Finished at depth.</h2>
          <p className="m-text-5">Some of the things members have completed in the building, and the floor where each one was finished.</p>
        </div>
        <table className="made__table">
          <caption className="visually-hidden">Works completed at Isoline, with their makers and the level where they were finished</caption>
          {" "}
          <thead>
            <tr>
              <th scope="col">Work</th>
              <th scope="col">Kind</th>
              <th scope="col">Maker</th>
              <th scope="col">Finished on</th>
            </tr>
          </thead>
          <tbody data-8b-items=":scope > tr">
            <tr>
              <td className="m-text-6 made__work">The Salt Year</td>
              <td className="m-text made__kind">Novel</td>
              <td className="m-text made__maker">Teodor Lund</td>
              <td className="m-text-4"><span className="made__swatch" data-level="1" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 1</td>
            </tr>
            <tr>
              <td className="m-text-6 made__work">Small Hours</td>
              <td className="m-text made__kind">Album, eight tracks</td>
              <td className="m-text made__maker">Ines Varga</td>
              <td className="m-text-4"><span className="made__swatch" data-level="3" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 3</td>
            </tr>
            <tr>
              <td className="m-text-6 made__work">Where the Fox Sleeps</td>
              <td className="m-text made__kind">Picture book</td>
              <td className="m-text made__maker">Maren Holt</td>
              <td className="m-text-4"><span className="made__swatch" data-level="2" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 2</td>
            </tr>
            <tr>
              <td className="m-text-6 made__work">Tidewater Grotesk</td>
              <td className="m-text made__kind">Typeface, four weights</td>
              <td className="m-text made__maker">Pell Okafor</td>
              <td className="m-text-4"><span className="made__swatch" data-level="2" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 2</td>
            </tr>
            <tr>
              <td className="m-text-6 made__work">The Collected Letters of R. Anand</td>
              <td className="m-text made__kind">Translation</td>
              <td className="m-text made__maker">Arun Desai</td>
              <td className="m-text-4"><span className="made__swatch" data-level="1" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 1</td>
            </tr>
            <tr>
              <td className="m-text-6 made__work">Soil Memory</td>
              <td className="m-text made__kind">Doctoral thesis</td>
              <td className="m-text made__maker">Lise Brandt</td>
              <td className="m-text-4"><span className="made__swatch" data-level="1" data-8b-motion="step" aria-hidden="true" data-8b-items=":scope > span"><span /><span /><span /></span>Level 1</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
