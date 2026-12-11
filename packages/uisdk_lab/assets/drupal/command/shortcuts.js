import{a as m}from"../chunks/chunk-M6JXTHZX.js";import{a as t,fa as o,ua as e,z as a}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"profile",label:"Profile",icon:e,shortcut:"mod+p"},{value:"billing",label:"Billing",icon:a,shortcut:"mod+b"},{value:"settings",label:"Settings",icon:o,shortcut:"mod+s"}];function d(n){n.hasChildNodes()||(n.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search settings" placeholder="Search settings\u2026" />
        </ui-command-input>
        <ui-command-list>
          <ui-command-group>
            <ui-command-group-label>Settings</ui-command-group-label>
            ${u.map(i=>`
                  <ui-command-item value="${i.value}" shortcut="${i.shortcut}">
                    <ui-command-item-icon>${t(i.icon,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
                    <span>${i.label}</span>
                    <ui-command-shortcut></ui-command-shortcut>
                  </ui-command-item>
                `).join("")}
          </ui-command-group>
        </ui-command-list>
      </ui-command>
    </div>
  `),n.querySelector("ui-command").addEventListener("action",i=>m(n,`Ran ${i.detail.value}`))}export{d as mount};
