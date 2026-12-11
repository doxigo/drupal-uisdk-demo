import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{a,l as n}from"../chunks/chunk-V4LHUZ3D.js";var c=["7KQ2-M9XD","P4TR-8HZC","W3NB-6JUE","C5YF-2LSA"];function u(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <ui-collapsible data-variant="card">
        <ui-collapsible-trigger>
          <button type="button" aria-expanded="false">
            <span data-slot="stack">
              <span>Recovery codes</span>
              <span data-slot="hint">Each code signs you in once</span>
            </span>
            ${a(n,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-collapsible-trigger>
        <ui-collapsible-panel hidden>
          <div data-slot="stack">
            <ul>${c.map(l=>`<li>${l}</li>`).join("")}</ul>
            <button type="button">Done</button>
          </div>
        </ui-collapsible-panel>
      </ui-collapsible>
    </div>
  `);let t=e.querySelector("ui-collapsible");e.querySelector("[data-slot=controls] button").addEventListener("click",()=>t.api.toggle()),e.querySelector("ui-collapsible-panel button").addEventListener("click",()=>t.api.close()),t.addEventListener("openchange",l=>{let{value:i,reason:s}=l.detail;o(e,`${i?"Opened":"Closed"} (${s})`)})}export{u as mount};
