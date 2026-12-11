import type { CSSProperties } from 'react';

/** day: daily schedule beside a sticky colour dial (demo: a weekday from 7:30 to 21:00) (animation: scene:day-dial) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day">
      <div className="shell day__grid">
        <div className="day__dial" aria-hidden="true">
          <svg className="m-well-2 day__well" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
            <g className="m-well__band" style={{ '--well-d': "0" } as CSSProperties}>
              <path d="M980 500C980 580 955.7 670.7 915.7 740C875.7 809.3 809.3 875.7 740 915.7C670.7 955.7 580 980 500 980C420 980 329.3 955.7 260 915.7C190.7 875.7 124.3 809.3 84.3 740C44.3 670.7 20 580 20 500C20 420 44.3 329.3 84.3 260C124.3 190.7 190.7 124.3 260 84.3C329.3 44.3 420 20 500 20C580 20 670.7 44.3 740 84.3C809.3 124.3 875.7 190.7 915.7 260C955.7 329.3 980 420 980 500Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.08" } as CSSProperties}>
              <path d="M934.3 487.8C934.3 561.6 911.9 645.3 875 709.3C838 773.2 776.7 834.5 712.8 871.5C648.8 908.4 565.1 930.8 491.3 930.8C417.4 930.8 333.7 908.4 269.7 871.5C205.8 834.5 144.5 773.2 107.6 709.3C70.6 645.3 48.2 561.6 48.2 487.8C48.2 413.9 70.6 330.2 107.6 266.2C144.5 202.3 205.8 141 269.7 104.1C333.7 67.1 417.4 44.7 491.3 44.7C565.1 44.7 648.8 67.1 712.8 104.1C776.7 141 838 202.3 875 266.2C911.9 330.2 934.3 413.9 934.3 487.8Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.15" } as CSSProperties}>
              <path d="M891.7 476.3C891.7 544.5 871.1 621.7 837 680.7C802.9 739.7 746.4 796.2 687.4 830.2C628.4 864.3 551.2 885 483.1 885C415 885 337.8 864.3 278.8 830.2C219.8 796.2 163.3 739.7 129.2 680.7C95.2 621.7 74.5 544.5 74.5 476.3C74.5 408.2 95.2 331 129.2 272C163.3 213 219.8 156.5 278.8 122.5C337.8 88.4 415 67.7 483.1 67.7C551.2 67.7 628.4 88.4 687.4 122.5C746.4 156.5 802.9 213 837 272C871.1 331 891.7 408.2 891.7 476.3Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.23" } as CSSProperties}>
              <path d="M850.3 465.2C850.3 527.8 831.3 598.6 800 652.8C768.8 706.9 716.9 758.8 662.7 790.1C608.6 821.3 537.7 840.3 475.2 840.3C412.6 840.3 341.8 821.3 287.6 790.1C233.5 758.8 181.6 706.9 150.3 652.8C119.1 598.6 100.1 527.8 100.1 465.2C100.1 402.7 119.1 331.8 150.3 277.7C181.6 223.5 233.5 171.6 287.6 140.4C341.8 109.1 412.6 90.1 475.2 90.1C537.7 90.1 608.6 109.1 662.7 140.4C716.9 171.6 768.8 223.5 800 277.7C831.3 331.8 850.3 402.7 850.3 465.2Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.31" } as CSSProperties}>
              <path d="M809.5 454.3C809.5 511.3 792.2 576 763.7 625.4C735.2 674.8 687.8 722.1 638.4 750.6C589 779.1 524.4 796.4 467.4 796.4C410.3 796.4 345.7 779.1 296.3 750.6C246.9 722.1 199.6 674.8 171.1 625.4C142.5 576 125.2 511.3 125.2 454.3C125.2 397.3 142.5 332.6 171.1 283.2C199.6 233.9 246.9 186.5 296.3 158C345.7 129.5 410.3 112.2 467.4 112.2C524.4 112.2 589 129.5 638.4 158C687.8 186.5 735.2 233.9 763.7 283.2C792.2 332.6 809.5 397.3 809.5 454.3Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.38" } as CSSProperties}>
              <path d="M769.2 443.5C769.2 495.1 753.6 553.6 727.8 598.3C702 643 659.1 685.8 614.5 711.6C569.8 737.4 511.3 753.1 459.7 753.1C408.1 753.1 349.5 737.4 304.9 711.6C260.2 685.8 217.3 643 191.5 598.3C165.7 553.6 150.1 495.1 150.1 443.5C150.1 391.9 165.7 333.4 191.5 288.7C217.3 244 260.2 201.2 304.9 175.4C349.5 149.6 408.1 133.9 459.7 133.9C511.3 133.9 569.8 149.6 614.5 175.4C659.1 201.2 702 244 727.8 288.7C753.6 333.4 769.2 391.9 769.2 443.5Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.46" } as CSSProperties}>
              <path d="M729.4 432.8C729.4 479.1 715.3 531.5 692.2 571.5C669.1 611.6 630.7 649.9 590.7 673C550.7 696.2 498.3 710.2 452 710.2C405.8 710.2 353.4 696.2 313.3 673C273.3 649.9 234.9 611.6 211.8 571.5C188.7 531.5 174.7 479.1 174.7 432.8C174.7 386.6 188.7 334.2 211.8 294.2C234.9 254.1 273.3 215.7 313.3 192.6C353.4 169.5 405.8 155.5 452 155.5C498.3 155.5 550.7 169.5 590.7 192.6C630.7 215.7 669.1 254.1 692.2 294.2C715.3 334.2 729.4 386.6 729.4 432.8Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.54" } as CSSProperties}>
              <path d="M689.9 422.2C689.9 463.1 677.4 509.5 657 544.9C636.5 580.4 602.6 614.3 567.2 634.8C531.7 655.2 485.4 667.6 444.5 667.6C403.6 667.6 357.2 655.2 321.8 634.8C286.3 614.3 252.4 580.4 231.9 544.9C211.5 509.5 199.1 463.1 199.1 422.2C199.1 381.3 211.5 335 231.9 299.5C252.4 264.1 286.3 230.2 321.8 209.7C357.2 189.3 403.6 176.8 444.5 176.8C485.4 176.8 531.7 189.3 567.2 209.7C602.6 230.2 636.5 264.1 657 299.5C677.4 335 689.9 381.3 689.9 422.2Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.62" } as CSSProperties}>
              <path d="M650.6 411.7C650.6 447.3 639.8 487.7 622 518.6C604.2 549.4 574.6 579 543.8 596.8C512.9 614.6 472.6 625.4 436.9 625.4C401.3 625.4 361 614.6 330.1 596.8C299.3 579 269.7 549.4 251.9 518.6C234.1 487.7 223.3 447.3 223.3 411.7C223.3 376.1 234.1 335.7 251.9 304.9C269.7 274.1 299.3 244.5 330.1 226.7C361 208.9 401.3 198.1 436.9 198.1C472.6 198.1 512.9 208.9 543.8 226.7C574.6 244.5 604.2 274.1 622 304.9C639.8 335.7 650.6 376.1 650.6 411.7Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.69" } as CSSProperties}>
              <path d="M611.6 401.3C611.6 431.6 602.4 466.1 587.2 492.3C572 518.6 546.8 543.8 520.6 559C494.3 574.2 459.8 583.4 429.5 583.4C399.1 583.4 364.7 574.2 338.4 559C312.1 543.8 286.9 518.6 271.7 492.3C256.6 466.1 247.3 431.6 247.3 401.3C247.3 370.9 256.6 336.5 271.7 310.2C286.9 283.9 312.1 258.7 338.4 243.5C364.7 228.4 399.1 219.1 429.5 219.1C459.8 219.1 494.3 228.4 520.6 243.5C546.8 258.7 572 283.9 587.2 310.2C602.4 336.5 611.6 370.9 611.6 401.3Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.77" } as CSSProperties}>
              <path d="M572.8 390.9C572.8 416 565.2 444.5 552.6 466.3C540.1 488 519.2 508.9 497.5 521.5C475.7 534 447.2 541.7 422.1 541.7C396.9 541.7 368.4 534 346.7 521.5C324.9 508.9 304 488 291.5 466.3C278.9 444.5 271.3 416 271.3 390.9C271.3 365.8 278.9 337.3 291.5 315.5C304 293.7 324.9 272.9 346.7 260.3C368.4 247.7 396.9 240.1 422.1 240.1C447.2 240.1 475.7 247.7 497.5 260.3C519.2 272.9 540.1 293.7 552.6 315.5C565.2 337.3 572.8 365.8 572.8 390.9Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.85" } as CSSProperties}>
              <path d="M534.3 380.5C534.3 400.5 528.2 423.1 518.2 440.3C508.3 457.6 491.7 474.1 474.5 484.1C457.2 494.1 434.6 500.1 414.7 500.1C394.7 500.1 372.1 494.1 354.9 484.1C337.6 474.1 321.1 457.6 311.1 440.3C301.1 423.1 295.1 400.5 295.1 380.5C295.1 360.6 301.1 338 311.1 320.8C321.1 303.5 337.6 286.9 354.9 277C372.1 267 394.7 261 414.7 261C434.6 261 457.2 267 474.5 277C491.7 286.9 508.3 303.5 518.2 320.8C528.2 338 534.3 360.6 534.3 380.5Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "0.92" } as CSSProperties}>
              <path d="M495.9 370.3C495.9 385 491.4 401.7 484 414.5C476.6 427.3 464.4 439.5 451.6 446.9C438.8 454.3 422.1 458.8 407.3 458.8C392.6 458.8 375.8 454.3 363.1 446.9C350.3 439.5 338 427.3 330.7 414.5C323.3 401.7 318.8 385 318.8 370.3C318.8 355.5 323.3 338.8 330.7 326C338 313.2 350.3 301 363.1 293.6C375.8 286.2 392.6 281.7 407.3 281.7C422.1 281.7 438.8 286.2 451.6 293.6C464.4 301 476.6 313.2 484 326C491.4 338.8 495.9 355.5 495.9 370.3Z" />
            </g>
            <g className="m-well__band" style={{ '--well-d': "1" } as CSSProperties}>
              <path d="M457.6 360C457.6 369.6 454.7 380.5 449.9 388.8C445.1 397.1 437.1 405.1 428.8 409.9C420.5 414.7 409.6 417.6 400 417.6C390.4 417.6 379.5 414.7 371.2 409.9C362.9 405.1 354.9 397.1 350.1 388.8C345.3 380.5 342.4 369.6 342.4 360C342.4 350.4 345.3 339.5 350.1 331.2C354.9 322.9 362.9 314.9 371.2 310.1C379.5 305.3 390.4 302.4 400 302.4C409.6 302.4 420.5 305.3 428.8 310.1C437.1 314.9 445.1 322.9 449.9 331.2C454.7 339.5 457.6 350.4 457.6 360Z" />
            </g>
          </svg>
        </div>
        <div className="day__main">
          <div className="day__head">
            <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">The building has a day of its own.</h2>
            <p className="m-text-5">The floors open in order and the quiet moves through them. Here is a weekday, from the first key to the last light.</p>
          </div>
          <ol className="day__list" data-8b-items=":scope > .day__row">
            <li className="day__row">
              <time className="day__time" dateTime="07:30">7:30</time>
              {" "}
              <div className="day__body">
                <span className="m-badge-2"><span className="m-badge__swatch" aria-hidden="true" />Level 3</span>
                <h3 className="m-text-6">Doors and coffee</h3>
                <p className="m-text">The top floor opens first. Say hello now; it is the loudest the building gets.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="09:00">9:00</time>
              {" "}
              <div className="day__body">
                <span className="m-badge"><span className="m-badge__swatch" aria-hidden="true" />Level 2</span>
                <h3 className="m-text-6">Quiet hours begin</h3>
                <p className="m-text">Flow fills up. Voices drop to a whisper and the long desks go still.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="10:30">10:30</time>
              {" "}
              <div className="day__body">
                <span className="m-badge-3"><span className="m-badge__swatch" aria-hidden="true" />Level 1</span>
                <h3 className="m-text-6">The deep block</h3>
                <p className="m-text">Phones go into lockers at the stairs. Booths are held for three hours, no knocking.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="13:30">13:30</time>
              {" "}
              <div className="day__body">
                <span className="m-badge-2"><span className="m-badge__swatch" aria-hidden="true" />Level 3</span>
                <h3 className="m-text-6">Up for lunch</h3>
                <p className="m-text">One long table on the roof. Talk about anything except what you are working on.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="15:00">15:00</time>
              {" "}
              <div className="day__body">
                <span className="m-badge-3"><span className="m-badge__swatch" aria-hidden="true" />Level 1</span>
                <h3 className="m-text-6">Second descent</h3>
                <p className="m-text">The afternoon block. Most members say this is when the real work happens.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="18:30">18:30</time>
              {" "}
              <div className="day__body">
                <span className="m-badge-2"><span className="m-badge__swatch" aria-hidden="true" />Level 3</span>
                <h3 className="m-text-6">Surfacing</h3>
                <p className="m-text">Lights warm up, the roof opens, and on Thursdays someone talks about how they finished something.</p>
              </div>
            </li>
            <li className="day__row">
              <time className="day__time" dateTime="21:00">21:00</time>
              {" "}
              <div className="day__body">
                <span className="m-badge"><span className="m-badge__swatch" aria-hidden="true" />All levels</span>
                <h3 className="m-text-6">Last light</h3>
                <p className="m-text">The building closes from the bottom up. Residents keep a key to their booth.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
