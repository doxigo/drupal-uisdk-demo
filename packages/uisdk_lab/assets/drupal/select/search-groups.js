import{a as l,k as a,l as u}from"../chunks/chunk-V4LHUZ3D.js";var c=[{label:"Americas",items:[{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"mx",label:"Mexico"}]},{label:"Europe",items:[{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"es",label:"Spain"}]},{label:"Asia Pacific",items:[{value:"au",label:"Australia"},{value:"jp",label:"Japan"},{value:"sg",label:"Singapore"}]}];function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Country</ui-field-label>
      <ui-select placeholder="Select a country">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${l(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-input>
            <input aria-label="Search countries" placeholder="Search countries\u2026" />
          </ui-select-input>
          <ui-select-empty>No countries found.</ui-select-empty>
          <ui-select-list>
            ${c.map(t=>`
                  <ui-select-group>
                    <ui-select-group-label>${t.label}</ui-select-group-label>
                    ${t.items.map(e=>`
                          <ui-select-item value="${e.value}" label="${e.label}">
                            <ui-select-item-text>${e.label}</ui-select-item-text>
                            <ui-select-item-indicator>${l(a,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                          </ui-select-item>
                        `).join("")}
                  </ui-select-group>
                `).join("")}
          </ui-select-list>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `)}export{r as mount};
