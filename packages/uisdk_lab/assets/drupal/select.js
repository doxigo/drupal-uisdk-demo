import{a as e,k as t,l as u}from"./chunks/chunk-V4LHUZ3D.js";var a=[{value:"viewer",label:"Viewer"},{value:"commenter",label:"Commenter"},{value:"editor",label:"Editor"},{value:"admin",label:"Admin"}];function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Role</ui-field-label>
      <ui-select placeholder="Select a role">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${a.map(l=>`
                <ui-select-item value="${l.value}">
                  ${l.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `)}export{r as mount};
