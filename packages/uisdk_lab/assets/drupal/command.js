import{F as u,a as o,ea as l,fa as c,i as m,j as n,ua as t,z as e}from"./chunks/chunk-V4LHUZ3D.js";var d=[{value:"calendar",label:"Calendar",icon:n},{value:"emoji",label:"Search Emoji",icon:u},{value:"calculator",label:"Calculator",icon:m,disabled:!0}],r=[{value:"profile",label:"Profile",icon:t,shortcut:"mod+p"},{value:"billing",label:"Billing",icon:e,shortcut:"mod+b"},{value:"settings",label:"Settings",icon:c,shortcut:"mod+s"}];function p(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-command>
      <div data-slot="row">
          ${o(l,{"aria-hidden":"true"}).outerHTML}
          <ui-command-input>
            <input aria-label="Search commands" placeholder="Type a command or search\u2026" />
          </ui-command-input>
      </div>
      <ui-command-empty>No results found.</ui-command-empty>
      <ui-command-list>
        <ui-command-group>
          <ui-command-group-label>Suggestions</ui-command-group-label>
          ${d.map(a=>`
                <ui-command-item value="${a.value}" ${a.disabled?"disabled":""}>
                  <ui-command-item-icon>${o(a.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                  <span>${a.label}</span>
                </ui-command-item>
              `).join("")}
        </ui-command-group>
        <ui-command-separator></ui-command-separator>
        <ui-command-group>
          <ui-command-group-label>Settings</ui-command-group-label>
          ${r.map(a=>`
                <ui-command-item value="${a.value}" shortcut="${a.shortcut}">
                  <ui-command-item-icon>${o(a.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                  <span>${a.label}</span>
                  <ui-command-shortcut></ui-command-shortcut>
                </ui-command-item>
              `).join("")}
        </ui-command-group>
      </ui-command-list>
    </ui-command>
  `)}export{p as mount};
