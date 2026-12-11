import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{$ as i,a as t,da as b,sa as e,u as r,x as l}from"../chunks/chunk-V4LHUZ3D.js";var n=[{label:"Cut",icon:b},{label:"Copy",icon:l},{label:"Paste",icon:r}];function s(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-toolbar aria-label="Edit">
      <ui-toolbar-group aria-label="Clipboard">
        ${n.map(a=>`
              <ui-toolbar-button>
                <button aria-label="${a.label}">
                  ${t(a.icon,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-toolbar-button>
            `).join("")}
      </ui-toolbar-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-group disabled aria-label="History">
        <ui-toolbar-button>
          <button aria-label="Undo">
            ${t(e,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-toolbar-button>
        <ui-toolbar-button>
          <button aria-label="Redo">
            ${t(i,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-toolbar-button>
      </ui-toolbar-group>
    </ui-toolbar>
  `),o.querySelectorAll('[aria-label="Clipboard"] button').forEach((a,d)=>{a.addEventListener("click",()=>u(o,n[d].label))})}export{s as mount};
