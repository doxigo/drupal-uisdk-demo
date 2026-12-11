import{a as d}from"../chunks/chunk-M6JXTHZX.js";import{F as t,a,ea as c,fa as m,i as n,j as l,ua as r,z as u}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"calendar",label:"Calendar",icon:l},{value:"emoji",label:"Search Emoji",icon:t},{value:"calculator",label:"Calculator",icon:n,disabled:!0},{value:"profile",label:"Profile",icon:r},{value:"billing",label:"Billing",icon:u},{value:"settings",label:"Settings",icon:m}];function g(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <ui-popover>
        <ui-popover-trigger>
          <button>Actions</button>
        </ui-popover-trigger>
        <ui-popover-content hidden>
          <ui-command>
            <div data-slot="row">
              ${a(c,{"aria-hidden":"true"}).outerHTML}
              <ui-command-input>
                <input aria-label="Search actions" placeholder="Search actions\u2026" />
              </ui-command-input>
            </div>
            <ui-command-empty>No results found.</ui-command-empty>
            <ui-command-list>
              <ui-command-group>
                <ui-command-group-label>Suggestions</ui-command-group-label>
                ${s.map(e=>`
                      <ui-command-item value="${e.value}" ${e.disabled?"disabled":""}>
                        <ui-command-item-icon>${a(e.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                        ${e.label}
                      </ui-command-item>
                    `).join("")}
              </ui-command-group>
            </ui-command-list>
          </ui-command>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let p=i.querySelector("ui-popover"),o=i.querySelector("ui-command");o.addEventListener("action",e=>{d(i,`Ran ${e.detail.value}`),o.query="",p.open=!1})}export{g as mount};
