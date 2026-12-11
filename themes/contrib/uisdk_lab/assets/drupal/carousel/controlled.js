import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{a,m as u,n as t}from"../chunks/chunk-V4LHUZ3D.js";var o=[1,2,3,4,5];function n(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-carousel aria-label="Featured">
      <div data-slot="row">
        <ui-carousel-previous>
          <button aria-label="Previous slide">${a(u,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-previous>
        <ui-carousel-viewport>
          <ui-carousel-content>
            ${o.map(i=>`<ui-carousel-item><div data-slot="tile">${i}</div></ui-carousel-item>`).join("")}
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-next>
          <button aria-label="Next slide">${a(t,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-carousel-next>
      </div>
    </ui-carousel>
  `),e.querySelector("ui-carousel").addEventListener("pagechange",i=>{r(e,`Page ${i.detail.value} (${i.detail.reason})`)})}export{n as mount};
