import{F as o,a as e,ea as t,fa as d,i as l,j as n,ua as c,z as m}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"calendar",label:"Calendar",icon:n},{value:"emoji",label:"Search Emoji",icon:o},{value:"calculator",label:"Calculator",icon:l,disabled:!0},{value:"profile",label:"Profile",icon:c},{value:"billing",label:"Billing",icon:m},{value:"settings",label:"Settings",icon:d}];function s(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-command>
      <div data-slot="row">
          ${e(t,{"aria-hidden":"true"}).outerHTML}
          <ui-command-input>
            <input aria-label="Search commands" placeholder="Try \u201Cprf\u201D or \u201Cemo\u201D\u2026" />
          </ui-command-input>
      </div>
      <ui-command-empty>No results found.</ui-command-empty>
      <ui-command-list>
        ${u.map(a=>`
              <ui-command-item value="${a.value}" ${a.disabled?"disabled":""}>
                <ui-command-item-icon>${e(a.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                <ui-command-item-text>${a.label}</ui-command-item-text>
              </ui-command-item>
            `).join("")}
      </ui-command-list>
    </ui-command>
  `)}export{s as mount};
