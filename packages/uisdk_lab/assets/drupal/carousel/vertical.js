import{a as e,l as o,o as t}from"../chunks/chunk-V4LHUZ3D.js";var r=[1,2,3,4,5];function l(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-carousel aria-label="Featured" orientation="vertical">
      <ui-carousel-viewport>
        <ui-carousel-content>
          ${r.map(u=>`<ui-carousel-item><div data-slot="tile">${u}</div></ui-carousel-item>`).join("")}
        </ui-carousel-content>
      </ui-carousel-viewport>
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${e(t,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-next>
          <button aria-label="Next slide">${e(o,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
    </ui-carousel>
  `)}export{l as mount};
