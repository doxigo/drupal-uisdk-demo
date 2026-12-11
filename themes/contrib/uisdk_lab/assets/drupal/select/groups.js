import{a as e,k as a,l as u}from"../chunks/chunk-V4LHUZ3D.js";var s=[{label:"Sans serif",items:[{value:"inter",label:"Inter"},{value:"geist",label:"Geist"}]},{label:"Serif",items:[{value:"source-serif",label:"Source Serif"},{value:"lora",label:"Lora"}]},{label:"Monospace",items:[{value:"geist-mono",label:"Geist Mono"},{value:"jetbrains-mono",label:"JetBrains Mono"}]}];function n(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-field>
      <ui-field-label>Font</ui-field-label>
      <ui-select placeholder="Select a font">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${s.map((t,o)=>`
                ${o>0?"<ui-select-separator></ui-select-separator>":""}
                <ui-select-group>
                  <ui-select-group-label>${t.label}</ui-select-group-label>
                  ${t.items.map(i=>`
                        <ui-select-item value="${i.value}">
                          ${i.label}
                          <ui-select-item-indicator>${e(a,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join("")}
                </ui-select-group>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `)}export{n as mount};
