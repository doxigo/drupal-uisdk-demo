import{P as o,a as n,c as i}from"../chunks/chunk-V4LHUZ3D.js";var a=e=>new Promise(t=>setTimeout(t,e));function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-button pending-announcement="Saving">
      <button>
        ${n(i,{"data-show":"idle","aria-hidden":"true"}).outerHTML}
        ${n(o,{"data-show":"pending","data-slot":"spinner","aria-hidden":"true"}).outerHTML}
        Save
      </button>
    </ui-button>
  `),e.querySelector("ui-button").addEventListener("action",t=>t.detail.waitUntil(a(1500)))}export{u as mount};
