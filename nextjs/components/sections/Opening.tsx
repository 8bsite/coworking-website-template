import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: headline over a huge colour field with a figure on its edge, then a statement and three anchors on the field's colour (animation: scene:opening-fall) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening">
      <div className="opening__stage">
        <svg className="m-well opening__well" viewBox="0 0 1000 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          <g className="m-well__band" style={{ '--well-d': "0" } as CSSProperties}>
            <path d="M120 -140C303.3 -210 970 -280 1140 -140C1310 0 1166.7 516.7 1140 700C1113.3 883.3 1053.3 897.5 980 960C906.7 1022.5 793.3 1068.3 700 1075C606.7 1081.7 500.8 1042.5 420 1000C339.2 957.5 270.8 893.3 215 820C159.2 746.7 114.2 650 85 560C55.8 470 34.2 396.7 40 280C45.8 163.3 -63.3 -70 120 -140Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.07" } as CSSProperties}>
            <path d="M170.4 -101.2C340 -165.9 957 -230.7 1114.4 -101.2C1271.7 28.4 1139 506.6 1114.4 676.3C1089.7 845.9 1034.1 859 966.3 916.9C898.4 974.7 793.5 1017.1 707.1 1023.3C620.8 1029.5 522.8 993.2 448 953.9C373.2 914.6 310 855.2 258.3 787.3C206.6 719.4 165 630 138 546.7C111 463.4 90.9 395.5 96.3 287.5C101.7 179.6 0.7 -36.4 170.4 -101.2Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.13" } as CSSProperties}>
            <path d="M215.3 -66.5C372.8 -126.6 945.4 -186.8 1091.5 -66.5C1237.5 53.8 1114.4 497.6 1091.5 655.1C1068.6 812.6 1017 824.7 954 878.4C891 932.1 793.7 971.5 713.5 977.2C633.3 982.9 542.4 949.3 473 912.8C403.5 876.3 344.8 821.1 296.9 758.1C248.9 695.2 210.3 612.1 185.2 534.8C160.2 457.5 141.5 394.5 146.6 294.3C151.6 194.1 57.8 -6.4 215.3 -66.5Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.2" } as CSSProperties}>
            <path d="M258.4 -33.3C404.2 -88.9 934.3 -144.6 1069.5 -33.3C1204.7 78.1 1090.7 489 1069.5 634.8C1048.3 780.5 1000.6 791.8 942.3 841.5C884 891.2 793.8 927.7 719.6 933C645.4 938.3 561.2 907.1 496.9 873.3C432.7 839.5 378.3 788.5 333.9 730.2C289.5 671.9 253.7 595 230.5 523.4C207.3 451.8 190.1 393.5 194.7 300.7C199.4 208 112.6 22.4 258.4 -33.3Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.27" } as CSSProperties}>
            <path d="M300.3 -0.9C434.7 -52.3 923.5 -103.6 1048.2 -0.9C1172.8 101.7 1067.7 480.6 1048.2 615C1028.6 749.4 984.6 759.8 930.9 805.6C877.1 851.4 794 885.1 725.6 889.9C657.1 894.8 579.5 866.1 520.3 834.9C461 803.8 410.9 756.7 369.9 703C329 649.2 296 578.3 274.6 512.3C253.2 446.3 237.3 392.6 241.6 307C245.9 221.5 165.9 50.4 300.3 -0.9Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.33" } as CSSProperties}>
            <path d="M341.4 30.8C464.6 -16.3 912.9 -63.4 1027.3 30.8C1141.6 124.9 1045.2 472.3 1027.3 595.6C1009.3 718.9 969 728.4 919.7 770.4C870.4 812.5 794.1 843.3 731.4 847.8C668.6 852.3 597.5 825.9 543.1 797.3C488.7 768.8 442.8 725.6 405.2 676.3C367.7 627 337.4 562 317.8 501.5C298.2 440.9 283.6 391.6 287.6 313.2C291.5 234.7 218.1 77.8 341.4 30.8Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.4" } as CSSProperties}>
            <path d="M381.8 61.9C494.1 19.1 902.5 -23.8 1006.7 61.9C1110.8 147.7 1023 464.2 1006.7 576.5C990.3 688.9 953.6 697.5 908.6 735.8C863.7 774.1 794.3 802.2 737.1 806.3C679.9 810.4 615.1 786.4 565.6 760.3C516.1 734.3 474.2 695 440 650.1C405.8 605.1 378.2 545.9 360.4 490.8C342.5 435.6 329.2 390.7 332.8 319.2C336.4 247.8 269.5 104.8 381.8 61.9Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.47" } as CSSProperties}>
            <path d="M421.7 92.7C523.2 54 892.2 15.2 986.3 92.7C1080.5 170.2 1001.1 456.2 986.3 557.7C971.6 659.2 938.4 667.1 897.8 701.7C857.2 736.3 794.4 761.6 742.8 765.3C691.1 769 632.5 747.3 587.8 723.8C543 700.3 505.2 664.8 474.3 624.2C443.4 583.6 418.5 530 402.3 480.2C386.2 430.4 374.2 389.8 377.4 325.2C380.6 260.6 320.2 131.5 421.7 92.7Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.53" } as CSSProperties}>
            <path d="M461.1 123.1C551.9 88.5 882.1 53.8 966.3 123.1C1050.5 192.5 979.5 448.3 966.3 539.1C953.1 629.9 923.3 636.9 887 667.9C850.7 698.8 794.6 721.5 748.4 724.8C702.1 728.2 649.7 708.8 609.7 687.7C569.7 666.7 535.8 634.9 508.2 598.6C480.5 562.2 458.2 514.4 443.8 469.8C429.3 425.2 418.6 388.9 421.5 331.1C424.4 273.4 370.3 157.8 461.1 123.1Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.6" } as CSSProperties}>
            <path d="M500.2 153.2C580.4 122.6 872 92 946.4 153.2C1020.8 214.5 958 440.5 946.4 520.7C934.7 600.9 908.5 607.1 876.4 634.5C844.3 661.8 794.7 681.9 753.9 684.8C713.1 687.7 666.8 670.6 631.4 652C596 633.4 566.1 605.3 541.7 573.2C517.3 541.1 497.6 498.8 484.8 459.5C472.1 420.1 462.6 388 465.2 337C467.7 285.9 420 183.9 500.2 153.2Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.67" } as CSSProperties}>
            <path d="M538.8 183.1C608.6 156.5 862 129.9 926.7 183.1C991.3 236.3 936.8 432.8 926.7 502.5C916.5 572.2 893.7 577.6 865.8 601.3C838 625.1 794.9 642.5 759.4 645.1C723.9 647.6 683.6 632.7 652.9 616.5C622.2 600.4 596.2 576 575 548.1C553.7 520.2 536.6 483.5 525.5 449.2C514.5 415 506.2 387.1 508.4 342.8C510.7 298.4 469.1 209.7 538.8 183.1Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.73" } as CSSProperties}>
            <path d="M577.2 212.7C636.5 190.1 852.1 167.4 907.1 212.7C962.1 258 915.7 425.1 907.1 484.4C898.5 543.7 879.1 548.2 855.4 568.5C831.7 588.7 795 603.5 764.8 605.7C734.6 607.8 700.4 595.1 674.3 581.4C648.1 567.7 626 546.9 608 523.2C589.9 499.5 575.3 468.2 565.9 439.1C556.5 410 549.5 386.3 551.4 348.5C553.2 310.8 517.9 235.3 577.2 212.7Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.8" } as CSSProperties}>
            <path d="M615.3 242.1C664.3 223.4 842.3 204.7 887.7 242.1C933.1 279.5 894.8 417.4 887.7 466.4C880.6 515.4 864.6 519.1 845 535.8C825.4 552.5 795.1 564.8 770.2 566.5C745.3 568.3 717 557.9 695.5 546.5C673.9 535.2 655.6 518 640.7 498.4C625.8 478.9 613.8 453 606 429C598.2 405 592.4 385.4 594 354.2C595.5 323.1 566.4 260.8 615.3 242.1Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.87" } as CSSProperties}>
            <path d="M653.2 271.3C691.9 256.5 832.6 241.8 868.4 271.3C904.3 300.8 874.1 409.9 868.4 448.5C862.8 487.2 850.1 490.2 834.7 503.4C819.2 516.6 795.3 526.3 775.6 527.7C755.9 529.1 733.6 520.8 716.5 511.9C699.4 502.9 685 489.3 673.2 473.9C661.5 458.4 652 438 645.8 419C639.7 400 635.1 384.5 636.3 359.9C637.5 335.3 614.5 286.1 653.2 271.3Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "0.93" } as CSSProperties}>
            <path d="M690.8 300.3C719.3 289.4 822.9 278.6 849.3 300.3C875.7 322.1 853.4 402.3 849.3 430.8C845.1 459.3 835.8 461.5 824.4 471.2C813 480.9 795.4 488 780.9 489.1C766.4 490.1 750 484 737.4 477.4C724.9 470.8 714.2 460.8 705.6 449.4C696.9 438.1 689.9 423 685.4 409.1C680.8 395.1 677.5 383.7 678.4 365.6C679.3 347.4 662.3 311.2 690.8 300.3Z" />
          </g>
          <g className="m-well__band" style={{ '--well-d': "1" } as CSSProperties}>
            <path d="M728.2 329.2C746.6 322.2 813.2 315.2 830.2 329.2C847.2 343.2 832.9 394.8 830.2 413.2C827.6 431.5 821.6 432.9 814.2 439.2C806.9 445.4 795.6 450 786.2 450.7C776.9 451.3 766.3 447.4 758.2 443.2C750.1 438.9 743.3 432.5 737.7 425.2C732.1 417.8 727.6 408.2 724.7 399.2C721.8 390.2 719.6 382.8 720.2 371.2C720.8 359.5 709.9 336.2 728.2 329.2Z" />
          </g>
        </svg>
        {" "}
        <div className="opening__figure">
          <div className="opening__figure-move m-cutout">
            <img src="https://images.unsplash.com/photo-1758523907019-9ee0ce38f822?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwc2l0dGluZyUyMGNoYWlyJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTEyOTUxMzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A man leans far back in an office chair, legs stretched out, eyes closed, thinking" width="3840" height="2160" fetchPriority="high" />
          </div>
        </div>
      </div>
      <div className="opening__first shell">
        <div className="opening__copy">
          <h1 className="m-text-2 opening__title">Work at your own depth.</h1>
          <p className="m-text-5 opening__lede">Isoline is a workspace built in layers. Talk on the top floor, flow on the middle one, and go quiet all the way down.</p>
          <div className="opening__actions">
            <a className="m-btn" href="#plans">
              <span className="m-btn__label">Book a day pass</span>
            </a>
            {" "}
            <a className="m-link" href="#depths">Walk the three floors</a>
          </div>
        </div>
      </div>
      <div className="opening__second" id="manifesto">
        <div className="shell">
          <p className="m-text-2 opening__statement" data-line="">Most offices are built for interruption. We built ours like a well.</p>
          <p className="m-text-5 opening__note" data-line="">Three floors, each quieter than the one above it. You choose how far down to go each morning, and the building keeps everyone else at their own depth.</p>
          <ul className="opening__depths" data-line="" aria-label="The three depths">
            <li>
              <a className="m-link" href="#depths">Shallow, level 3</a>
            </li>
            <li>
              <a className="m-link" href="#depths">Flow, level 2</a>
            </li>
            <li>
              <a className="m-link" href="#depths">Deep, level 1</a>
            </li>
          </ul>
        </div>
      </div>
    </OpeningSection>
  );
}
