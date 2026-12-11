import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{a,l}from"../chunks/chunk-V4LHUZ3D.js";var t=["Search now matches file contents, not only names.","Shared links remember the folder they were opened from.","Uploads resume after the connection drops."];function r(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-collapsible data-variant="card">
      <ui-collapsible-trigger>
        <button type="button" aria-expanded="false">
          <span data-slot="stack">
            <span>Release notes</span>
            <span data-slot="hint">Version 2.4, released October 28</span>
          </span>
          ${a(l,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-collapsible-trigger>
      <ui-collapsible-panel hidden>
        <ul>
          ${t.map(n=>`<li>${n}</li>`).join("")}
        </ul>
      </ui-collapsible-panel>
    </ui-collapsible>
  `),e.querySelector("ui-collapsible").addEventListener("openchangecomplete",n=>{i(e,n.detail.value?"Finished opening":"Finished closing")})}export{r as mount};
