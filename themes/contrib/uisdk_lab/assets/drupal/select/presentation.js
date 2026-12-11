import{a as e,k as i,l as u}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"backlog",label:"Backlog"},{value:"todo",label:"Todo"},{value:"in-progress",label:"In Progress"},{value:"in-review",label:"In Review"},{value:"done",label:"Done"}];function o(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-field>
      <ui-field-label>Status</ui-field-label>
      <ui-select default-value="todo" presentation="sheet">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${a.map(t=>`
                <ui-select-item value="${t.value}">
                  ${t.label}
                  <ui-select-item-indicator>${e(i,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `)}export{o as mount};
