import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{label:`Americas`,items:[{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`mx`,label:`Mexico`}]},{label:`Europe`,items:[{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`es`,label:`Spain`}]},{label:`Asia Pacific`,items:[{value:`au`,label:`Australia`},{value:`jp`,label:`Japan`},{value:`sg`,label:`Singapore`}]}];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Country</ui-field-label>
      <ui-select placeholder="Select a country">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-input>
            <input aria-label="Search countries" placeholder="Search countries…" />
          </ui-select-input>
          <ui-select-empty>No countries found.</ui-select-empty>
          <ui-select-list>
            ${r.map(n=>`
                  <ui-select-group>
                    <ui-select-group-label>${n.label}</ui-select-group-label>
                    ${n.items.map(n=>`
                          <ui-select-item value="${n.value}" label="${n.label}">
                            <ui-select-item-text>${n.label}</ui-select-item-text>
                            <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                          </ui-select-item>
                        `).join(``)}
                  </ui-select-group>
                `).join(``)}
          </ui-select-list>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{i as mount};