import{a as e,m as t,n as u}from"../chunks/chunk-V4LHUZ3D.js";var a=[1,2,3,4,5];function l(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-carousel aria-label="Featured" default-page="3">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${e(t,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${a.map(o=>`<ui-carousel-item><div data-slot="tile">${o}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${e(u,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
    </ui-carousel>
  `)}export{l as mount};
