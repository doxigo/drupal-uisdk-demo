import{a as i}from"./chunks/chunk-M6JXTHZX.js";import{L as o,M as n,a as t,g as a,ra as r}from"./chunks/chunk-V4LHUZ3D.js";var u=[{label:"Bold",icon:a},{label:"Italic",icon:o},{label:"Underline",icon:r}];function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-toolbar aria-label="Formatting">
      ${u.map(l=>`
            <ui-toggle>
              <button aria-label="${l.label}">
                <ui-toggle-icon>${t(l.icon,{"aria-hidden":"true"}).outerHTML}</ui-toggle-icon>
              </button>
            </ui-toggle>
          `).join("")}
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-button>
        <button aria-label="Insert link">
          ${t(n,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `),e.querySelectorAll("ui-toggle").forEach((l,b)=>{let{label:c}=u[b];l.addEventListener("pressedchange",d=>i(e,`${c} ${d.detail.value?"on":"off"}`))}),e.querySelector('[aria-label="Insert link"]').addEventListener("click",()=>i(e,"Insert link"))}export{m as mount};
