var l=[{name:"Blue Bottle Coffee",detail:"Coffee \xB7 0.2 mi"},{name:"Tartine Bakery",detail:"Bakery \xB7 0.4 mi"},{name:"Dolores Park",detail:"Park \xB7 0.5 mi"},{name:"Mission Dolores",detail:"Landmark \xB7 0.6 mi"},{name:"Ritual Coffee Roasters",detail:"Coffee \xB7 0.7 mi"}];function c(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ul data-slot="list" aria-label="Places">
        ${l.map(e=>`<li>
              <button type="button" data-place="${e.name}">${e.name}<span data-slot="hint">${e.detail}</span></button>
            </li>`).join("")}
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
  `);let a=t.querySelector("ui-drawer-content"),d=t.querySelector("ui-drawer-title"),s=t.querySelector("ui-drawer-description"),u=t.querySelector("ol li:last-child"),i=[...t.querySelectorAll("[data-place]")],r=e=>{for(let o of i)o.setAttribute("aria-pressed",String(o.dataset.place===e));d.textContent=`To ${e}`,u.textContent=`Arrive at ${e}.`},n=()=>{s.textContent=a.hasAttribute("data-interactive")?"12 min walk. Pick another place behind the sheet.":"12 min walk. Drag the sheet down to see the places."};for(let e of i)e.addEventListener("click",()=>r(e.dataset.place));new MutationObserver(n).observe(a,{attributes:!0,attributeFilter:["data-interactive"]}),r(l[0].name),n()}export{c as mount};
