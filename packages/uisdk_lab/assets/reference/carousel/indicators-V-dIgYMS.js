import"../chunks/carousel-mGwUex21.js";var e=[{name:`Dunes`},{name:`Forest`},{name:`Glacier`},{name:`Canyon`},{name:`Meadow`},{name:`Harbor`}];function t(t){t.innerHTML=`
    <ui-carousel aria-label="Photos">
      <ui-carousel-viewport>
        <ui-carousel-content>
          ${e.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join(``)}
        </ui-carousel-content>
      </ui-carousel-viewport>
      <ui-carousel-indicator-group aria-label="Choose a photo">
        ${e.map(e=>`<ui-carousel-indicator><button aria-label="${e.name}"></button></ui-carousel-indicator>`).join(``)}
      </ui-carousel-indicator-group>
    </ui-carousel>
  `}export{t as mount};