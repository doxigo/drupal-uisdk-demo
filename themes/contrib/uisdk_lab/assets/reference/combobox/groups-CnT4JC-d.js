import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{label:`Americas`,items:[{value:`America/New_York`,label:`New York`},{value:`America/Chicago`,label:`Chicago`},{value:`America/Denver`,label:`Denver`},{value:`America/Los_Angeles`,label:`Los Angeles`},{value:`America/Sao_Paulo`,label:`São Paulo`}]},{label:`Europe`,items:[{value:`Europe/London`,label:`London`},{value:`Europe/Paris`,label:`Paris`},{value:`Europe/Berlin`,label:`Berlin`},{value:`Europe/Madrid`,label:`Madrid`}]},{label:`Asia & Pacific`,items:[{value:`Asia/Tokyo`,label:`Tokyo`},{value:`Asia/Singapore`,label:`Singapore`},{value:`Asia/Kolkata`,label:`Kolkata`},{value:`Australia/Sydney`,label:`Sydney`}]}];function i(i){i.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Timezone</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search cities…" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show timezones">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No cities found.</ui-combobox-empty>
        <ui-combobox-list>
          ${r.map((n,r)=>`
                ${r>0?`<ui-combobox-separator></ui-combobox-separator>`:``}
                <ui-combobox-group>
                  <ui-combobox-group-label>${n.label}</ui-combobox-group-label>
                  ${n.items.map(n=>`
                        <ui-combobox-item value="${n.value}" label="${n.label}">
                          ${n.label}
                          <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                        </ui-combobox-item>
                      `).join(``)}
                </ui-combobox-group>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `}export{i as mount};