import{a as e,k as l,l as b}from"../chunks/chunk-V4LHUZ3D.js";var r=[{label:"Americas",items:[{value:"America/New_York",label:"New York"},{value:"America/Chicago",label:"Chicago"},{value:"America/Denver",label:"Denver"},{value:"America/Los_Angeles",label:"Los Angeles"},{value:"America/Sao_Paulo",label:"S\xE3o Paulo"}]},{label:"Europe",items:[{value:"Europe/London",label:"London"},{value:"Europe/Paris",label:"Paris"},{value:"Europe/Berlin",label:"Berlin"},{value:"Europe/Madrid",label:"Madrid"}]},{label:"Asia & Pacific",items:[{value:"Asia/Tokyo",label:"Tokyo"},{value:"Asia/Singapore",label:"Singapore"},{value:"Asia/Kolkata",label:"Kolkata"},{value:"Australia/Sydney",label:"Sydney"}]}];function m(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Timezone</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search cities\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show timezones">${e(b,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No cities found.</ui-combobox-empty>
        <ui-combobox-list>
          ${r.map((i,u)=>`
                ${u>0?"<ui-combobox-separator></ui-combobox-separator>":""}
                <ui-combobox-group>
                  <ui-combobox-group-label>${i.label}</ui-combobox-group-label>
                  ${i.items.map(o=>`
                        <ui-combobox-item value="${o.value}" label="${o.label}">
                          ${o.label}
                          <ui-combobox-item-indicator>${e(l,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                        </ui-combobox-item>
                      `).join("")}
                </ui-combobox-group>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `)}export{m as mount};
