import{a as t}from"../chunks/chunk-M6JXTHZX.js";import{V as o,Y as i,a,ia as u,oa as r,qa as n}from"../chunks/chunk-V4LHUZ3D.js";var b=[{value:"select",label:"Select",icon:o},{value:"draw",label:"Draw",icon:i},{value:"shape",label:"Shape",icon:u},{value:"text",label:"Text",icon:n}];function v(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-toolbar orientation="vertical" aria-label="Canvas">
      <ui-toggle-group default-value="select" deselectable="false" orientation="vertical" aria-label="Tool">
        ${b.map(l=>`
              <ui-toggle value="${l.value}">
                <button aria-label="${l.label}">
                  <ui-toggle-icon>${a(l.icon,{"aria-hidden":"true"}).outerHTML}</ui-toggle-icon>
                </button>
              </ui-toggle>
            `).join("")}
      </ui-toggle-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-button>
        <button aria-label="Delete">
          ${a(r,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `),e.querySelector("ui-toggle-group").addEventListener("valuechange",l=>{let[c]=l.detail.value;t(e,`${b.find(g=>g.value===c)?.label} tool`)}),e.querySelector('[aria-label="Delete"]').addEventListener("click",()=>t(e,"Deleted selection"))}export{v as mount};
