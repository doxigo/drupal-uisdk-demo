import{a,n as i}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"plans",label:"Plans",children:[{value:"free",label:"Free"},{value:"pro",label:"Pro"},{value:"enterprise",label:"Enterprise",disabled:!0}]},{value:"legacy",label:"Legacy plans",disabled:!0,children:[{value:"starter",label:"Starter"}]},{value:"custom",label:"Custom"}];function u(t){let l="";for(let e of t)l+=`
      <ui-tree-item value="${e.value}"${e.disabled?" disabled":""}>
        <ui-tree-item-label>
          ${e.children?`<ui-tree-item-indicator>${a(i,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          ${e.label}
        </ui-tree-item-label>
        ${e.children?`<ui-tree-group>${u(e.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return l}function s(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-switch default-checked>
            <ui-switch-thumb></ui-switch-thumb>
          </ui-switch>
          Focusable when disabled
        </label>
      </div>
      <ui-tree aria-label="Plans" default-expanded="plans">
        ${u(r)}
      </ui-tree>
    </div>
  `);let l=t.querySelector("ui-tree");l.items=r,t.querySelector("ui-switch").addEventListener("checkedchange",e=>{l.setAttribute("focusable-when-disabled",String(e.detail.value))})}export{s as mount};
