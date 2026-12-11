import{a as i,m as o,n as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[1,2,3,4,5,6,7,8];function l(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-carousel aria-label="Products" slides-per-page="3">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous page">${i(o,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${r.map(e=>`<ui-carousel-item><div data-slot="tile">${e}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next page">${i(u,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
      <div data-slot="row">
        <ui-carousel-indicator-group aria-label="Choose a page">
          ${r.map(e=>`<ui-carousel-indicator><button aria-label="Page ${e}"></button></ui-carousel-indicator>`).join("")}
        </ui-carousel-indicator-group>
      </div>
    </ui-carousel>
  `)}export{l as mount};
