// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening-fall
  motionKit.scene('opening-fall', () => {
    const section = document.getElementById('opening');
    const stage = section.querySelector('.opening__stage');
    const svg = section.querySelector('.opening__well');
    const core = svg.querySelector('.m-well__band:last-of-type path');
    const holder = section.querySelector('.opening__figure');
    const box = core.getBBox();
    motionKit.set(section, { '--opening-ox': `${box.x + box.width / 2}px`, '--opening-oy': `${box.y + box.height / 2}px` });
    motionKit.measure(() => {
      const ctm = svg.getScreenCTM();
      const stageBox = stage.getBoundingClientRect();
      const k = ctm.a;
      const cx = ctm.e + (box.x + box.width / 2) * k - stageBox.left;
      const cy = ctm.f + (box.y + box.height / 2) * k - stageBox.top;
      const w = stageBox.width, h = stageBox.height;
      const reach = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy));
      const radius = Math.min(box.width, box.height) * k * .42;
      motionKit.set(section, {
        '--opening-reach': reach / radius * 1.08,
        '--opening-fx': `${(cx - (holder.offsetLeft + holder.offsetWidth / 2)) * .8}px`,
        '--opening-fy': `${(cy - (holder.offsetTop + holder.offsetHeight / 2)) * .8}px`
      });
    });
  });

  // scene-script:day-dial
  motionKit.scene('day-dial', () => {
    const section = document.getElementById('day');
    const list = section.querySelector('.day__list');
    const rows = [...list.querySelectorAll('.day__row')];
    section.setAttribute('data-dialing', '');
    motionKit.track(list, 'top 62%', 'bottom 62%', progress => {
      const now = Math.min(rows.length - 1, Math.floor(progress * rows.length));
      rows.forEach((row, i) => row.toggleAttribute('data-now', i === now));
    });
  });

  // scene-script:rules-dig
  motionKit.scene('rules-dig', () => {
    const rows = [...document.querySelectorAll('#rules .rules__row')];
    motionKit.measure(() => rows.forEach(row => {
      const [left, right] = row.children;
      motionKit.set(row, { '--rules-gap': `${(row.offsetWidth - left.offsetWidth - right.offsetWidth) / 2 + 1}px` });
    }));
  });
}
