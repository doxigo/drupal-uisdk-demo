var e=[{name:"Dunes"},{name:"Forest"},{name:"Glacier"},{name:"Canyon"},{name:"Meadow"},{name:"Harbor"}];function i(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-carousel aria-label="Photos">
      <ui-carousel-viewport>
        <ui-carousel-content>
          ${e.map(a=>`<ui-carousel-item><div data-slot="tile">${a.name}</div></ui-carousel-item>`).join("")}
        </ui-carousel-content>
      </ui-carousel-viewport>
      <ui-carousel-indicator-group aria-label="Choose a photo">
        ${e.map(a=>`<ui-carousel-indicator><button aria-label="${a.name}"></button></ui-carousel-indicator>`).join("")}
      </ui-carousel-indicator-group>
    </ui-carousel>
  `)}export{i as mount};
