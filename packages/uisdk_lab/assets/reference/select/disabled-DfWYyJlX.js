import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`ca`,label:`Canada`},{value:`dk`,label:`Denmark`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`jp`,label:`Japan`},{value:`es`,label:`Spain`}],i=[{label:`Billing country`,disabled:!0},{label:`Shipping from`,readOnly:!0},{label:`Shipping to`}];function a(a){a.innerHTML=`
    <div data-slot="stack">
      ${i.map(i=>`
            <ui-field>
              <ui-field-label>${i.label}</ui-field-label>
              <ui-select
                ${i.disabled||i.readOnly?`default-value="fr"`:``}
                placeholder="Select a country"
                ${i.disabled?`disabled`:``}
                ${i.readOnly?`read-only`:``}
              >
                <ui-select-trigger>
                  <button>
                    <ui-select-value></ui-select-value>
                    ${e(n,{"aria-hidden":`true`}).outerHTML}
                  </button>
                </ui-select-trigger>
                <ui-select-content>
                  ${r.map(n=>`
                        <ui-select-item value="${n.value}"${n.value===`dk`?` disabled`:``}>
                          ${n.label}
                          <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join(``)}
                </ui-select-content>
              </ui-select>
            </ui-field>
          `).join(``)}
    </div>
  `}export{a as mount};