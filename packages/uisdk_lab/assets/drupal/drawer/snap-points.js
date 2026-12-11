var i=[{name:"Blue Bottle Coffee",detail:"Coffee \xB7 0.2 mi"},{name:"Tartine Bakery",detail:"Bakery \xB7 0.4 mi"},{name:"Dolores Park",detail:"Park \xB7 0.5 mi"},{name:"Mission Dolores",detail:"Landmark \xB7 0.6 mi"},{name:"Ritual Coffee Roasters",detail:"Coffee \xB7 0.7 mi"},{name:"Bi-Rite Creamery",detail:"Ice cream \xB7 0.7 mi"},{name:"Alamo Square",detail:"Park \xB7 1.1 mi"},{name:"The Castro Theatre",detail:"Cinema \xB7 1.2 mi"},{name:"Ferry Building",detail:"Market \xB7 2.3 mi"},{name:"Coit Tower",detail:"Landmark \xB7 2.9 mi"},{name:"Golden Gate Park",detail:"Park \xB7 3.0 mi"},{name:"Lands End",detail:"Trail \xB7 5.4 mi"}];function r(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-drawer snap-points="0.25,0.5,1" default-snap-point="0.5" expand-on-scroll>
      <ui-drawer-trigger><button>Find a Place</button></ui-drawer-trigger>
      <ui-drawer-backdrop hidden></ui-drawer-backdrop>
      <ui-drawer-content hidden>
        <ui-drawer-handle><button aria-label="Resize"></button></ui-drawer-handle>
        <div data-slot="stack">
          <ui-drawer-title>Places nearby</ui-drawer-title>
          <ui-drawer-description>Drag the drawer, or press the handle, to see more.</ui-drawer-description>
        </div>
        <div data-slot="scroll">
          <ul data-slot="list">
            ${i.map(a=>`<li>
                  <div>${a.name}</div>
                  <div data-slot="hint">${a.detail}</div>
                </li>`).join("")}
          </ul>
        </div>
      </ui-drawer-content>
    </ui-drawer>
  `)}export{r as mount};
