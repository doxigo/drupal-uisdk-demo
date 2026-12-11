import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{a as n,b as l}from"../chunks/chunk-V4LHUZ3D.js";function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-tooltip>
      <ui-tooltip-trigger>
        <button aria-label="Archive">${n(l,{"aria-hidden":"true"}).outerHTML}</button>
      </ui-tooltip-trigger>
      <ui-tooltip-content>Archive</ui-tooltip-content>
    </ui-tooltip>
  `);let o=e.querySelector("ui-tooltip");o.addEventListener("openchange",t=>i(e,t.detail.value?"Opening":"Closing")),o.addEventListener("openchangecomplete",t=>i(e,t.detail.value?"Open":"Closed"))}export{u as mount};
