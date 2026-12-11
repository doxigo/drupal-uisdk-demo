import"../chunks/drawer-BcETLEKq.js";var e=[{name:`Blue Bottle Coffee`,detail:`Coffee · 0.2 mi`},{name:`Tartine Bakery`,detail:`Bakery · 0.4 mi`},{name:`Dolores Park`,detail:`Park · 0.5 mi`},{name:`Mission Dolores`,detail:`Landmark · 0.6 mi`},{name:`Ritual Coffee Roasters`,detail:`Coffee · 0.7 mi`}];function t(t){t.innerHTML=`
    <div data-slot="stack">
      <ul data-slot="list" aria-label="Places">
        ${e.map(e=>`<li>
              <button type="button" data-place="${e.name}">${e.name}<span data-slot="hint">${e.detail}</span></button>
            </li>`).join(``)}
      </ul>
      <ui-drawer snap-points="0.2,0.6" modal-above="0.2">
        <ui-drawer-trigger><button>Get Directions</button></ui-drawer-trigger>
        <ui-drawer-backdrop hidden></ui-drawer-backdrop>
        <ui-drawer-content hidden>
          <ui-drawer-handle><button aria-label="Resize"></button></ui-drawer-handle>
          <div data-slot="row">
            <div data-slot="stack">
              <ui-drawer-title></ui-drawer-title>
              <ui-drawer-description></ui-drawer-description>
            </div>
            <ui-drawer-close><button>Done</button></ui-drawer-close>
          </div>
          <ol data-slot="stack">
            <li>Head north on Valencia St.</li>
            <li>Turn left onto 18th St.</li>
            <li></li>
          </ol>
        </ui-drawer-content>
      </ui-drawer>
    </div>
  `;let n=t.querySelector(`ui-drawer-content`),r=t.querySelector(`ui-drawer-title`),i=t.querySelector(`ui-drawer-description`),a=t.querySelector(`ol li:last-child`),o=[...t.querySelectorAll(`[data-place]`)],s=e=>{for(let t of o)t.setAttribute(`aria-pressed`,String(t.dataset.place===e));r.textContent=`To ${e}`,a.textContent=`Arrive at ${e}.`},c=()=>{i.textContent=n.hasAttribute(`data-interactive`)?`12 min walk. Pick another place behind the sheet.`:`12 min walk. Drag the sheet down to see the places.`};for(let e of o)e.addEventListener(`click`,()=>s(e.dataset.place));new MutationObserver(c).observe(n,{attributes:!0,attributeFilter:[`data-interactive`]}),s(e[0].name),c()}export{t as mount};