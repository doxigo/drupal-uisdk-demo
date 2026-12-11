import{a as t,m as a,n as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[1,2,3,4,5];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-carousel-previous for="featured-carousel">
          <button aria-label="Previous slide">${t(a,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-next for="featured-carousel">
          <button aria-label="Next slide">${t(u,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
        <button type="button" data-show-last>Show the Last Slide</button>
      </div>
      <ui-carousel id="featured-carousel" aria-label="Featured" drag="false">
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${r.map(i=>`<ui-carousel-item><div data-slot="tile">${i}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
      </ui-carousel>
    </div>
  `);let o=e.querySelector("ui-carousel");e.querySelector("[data-show-last]").addEventListener("click",()=>o.api.setPage(5))}export{s as mount};
