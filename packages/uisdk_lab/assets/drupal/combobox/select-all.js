import{T as b,a as e,k as l}from"../chunks/chunk-V4LHUZ3D.js";var u=[{label:"Americas",items:[{value:"America/New_York",label:"New York"},{value:"America/Chicago",label:"Chicago"},{value:"America/Denver",label:"Denver"},{value:"America/Los_Angeles",label:"Los Angeles"},{value:"America/Sao_Paulo",label:"S\xE3o Paulo"}]},{label:"Europe",items:[{value:"Europe/London",label:"London"},{value:"Europe/Paris",label:"Paris"},{value:"Europe/Berlin",label:"Berlin"},{value:"Europe/Madrid",label:"Madrid"}]},{label:"Asia & Pacific",items:[{value:"Asia/Tokyo",label:"Tokyo"},{value:"Asia/Singapore",label:"Singapore"},{value:"Asia/Kolkata",label:"Kolkata"},{value:"Australia/Sydney",label:"Sydney"}]}];function t(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-combobox multiple default-value="Europe/Paris">
      <div data-slot="stack">
        <ui-combobox-label>Timezones</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-input>
            <input placeholder="Add timezones\u2026" />
          </ui-combobox-input>
        </ui-combobox-chips>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No timezones found.</ui-combobox-empty>
        <ui-combobox-list>
          <ui-combobox-select-all>
            <span>
              ${e(l,{"aria-hidden":"true"}).outerHTML}
              ${e(b,{"aria-hidden":"true"}).outerHTML}
            </span>
            Select all
          </ui-combobox-select-all>
          ${u.map(o=>`
                <ui-combobox-group>
                  <ui-combobox-group-label>${o.label}</ui-combobox-group-label>
                  <ui-combobox-select-all>
                    <span data-hide="checked">Select all in ${o.label}</span>
                    <span data-show="checked">Clear ${o.label}</span>
                  </ui-combobox-select-all>
                  ${o.items.map(a=>`
                        <ui-combobox-item value="${a.value}" label="${a.label}">
                          <span>
                            <ui-combobox-item-indicator>${e(l,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                          </span>
                          ${a.label}
                        </ui-combobox-item>
                      `).join("")}
                </ui-combobox-group>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">\xD7</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `)}export{t as mount};
