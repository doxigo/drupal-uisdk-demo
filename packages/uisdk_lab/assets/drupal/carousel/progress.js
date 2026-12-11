import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as t,m as a,n as o}from"../chunks/chunk-V4LHUZ3D.js";var r=[1,2,3,4,5];function d(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-carousel aria-label="Featured">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${t(a,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${r.map(i=>`<ui-carousel-item><div data-slot="tile">${i}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${t(o,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
      <div data-slot="row">
        <div data-slot="bar">
          <div></div>
        </div>
      </div>
    </ui-carousel>
  `),e.querySelector("ui-carousel").addEventListener("pagechangecomplete",i=>{u(e,`Rested on slide ${i.detail.value}`)})}export{d as mount};
