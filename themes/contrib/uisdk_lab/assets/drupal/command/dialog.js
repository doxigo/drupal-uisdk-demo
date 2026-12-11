import{a as c}from"../chunks/chunk-M6JXTHZX.js";import{F as n,a as e,ea as u,fa as t,i as o,j as l,ua as m,z as d}from"../chunks/chunk-V4LHUZ3D.js";var g=[{value:"calendar",label:"Calendar",icon:l},{value:"emoji",label:"Search Emoji",icon:n},{value:"calculator",label:"Calculator",icon:o,disabled:!0},{value:"profile",label:"Profile",icon:m},{value:"billing",label:"Billing",icon:d},{value:"settings",label:"Settings",icon:t}];function b(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <ui-dialog>
        <ui-dialog-trigger shortcut="mod+k">
          <button>
            Search\u2026
            <ui-dialog-shortcut></ui-dialog-shortcut>
          </button>
        </ui-dialog-trigger>
        <ui-dialog-backdrop hidden></ui-dialog-backdrop>
        <ui-dialog-content hidden>
          <ui-dialog-title>Command palette</ui-dialog-title>
          <ui-command>
            <div data-slot="row">
              ${e(u,{"aria-hidden":"true"}).outerHTML}
              <ui-command-input>
                <input aria-label="Search commands" placeholder="Type a command or search\u2026" />
              </ui-command-input>
            </div>
            <ui-command-empty>No results found.</ui-command-empty>
            <ui-command-list>
              <ui-command-group>
                <ui-command-group-label>Suggestions</ui-command-group-label>
                ${g.map(i=>`
                      <ui-command-item value="${i.value}" ${i.disabled?"disabled":""}>
                        <ui-command-item-icon>${e(i.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                        ${i.label}
                      </ui-command-item>
                    `).join("")}
              </ui-command-group>
            </ui-command-list>
          </ui-command>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `);let r=a.querySelector("ui-dialog");a.querySelector("ui-command").addEventListener("action",i=>{c(a,`Ran ${i.detail.value}`),r.open=!1})}export{b as mount};
