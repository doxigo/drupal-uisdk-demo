import"../chunks/carousel-mGwUex21.js";var e=[{name:`Dunes`},{name:`Forest`},{name:`Glacier`},{name:`Canyon`},{name:`Meadow`},{name:`Harbor`}];function t(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-carousel aria-label="Photos">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${e.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
      <ui-carousel aria-label="Thumbnails" drag-free slides-per-page="auto">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${e.map((e,t)=>`<ui-carousel-item aria-label="${e.name}"><button type="button" data-page="${t+1}" aria-pressed="${t===0}">${e.name}</button></ui-carousel-item>`).join(``)}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
    </div>
  `;let n=t.querySelector(`ui-carousel`),r=[...t.querySelectorAll(`button[data-page]`)],i=e=>{for(let t of r)t.setAttribute(`aria-pressed`,String(t.dataset.page===String(e)));r[e-1]?.scrollIntoView({block:`nearest`,inline:`nearest`})};for(let e of r)e.addEventListener(`click`,()=>n.page=Number(e.dataset.page));n.addEventListener(`pagechange`,e=>i(e.detail.value))}export{t as mount};