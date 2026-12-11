var o=[{name:"Dunes"},{name:"Forest"},{name:"Glacier"},{name:"Canyon"},{name:"Meadow"},{name:"Harbor"}];function r(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-carousel aria-label="Photos">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${o.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
      <ui-carousel aria-label="Thumbnails" drag-free slides-per-page="auto">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${o.map((e,a)=>`<ui-carousel-item aria-label="${e.name}"><button type="button" data-page="${a+1}" aria-pressed="${a===0}">${e.name}</button></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
    </div>
  `);let n=t.querySelector("ui-carousel"),i=[...t.querySelectorAll("button[data-page]")],u=e=>{for(let a of i)a.setAttribute("aria-pressed",String(a.dataset.page===String(e)));i[e-1]?.scrollIntoView({block:"nearest",inline:"nearest"})};for(let e of i)e.addEventListener("click",()=>n.page=Number(e.dataset.page));n.addEventListener("pagechange",e=>u(e.detail.value))}export{r as mount};
