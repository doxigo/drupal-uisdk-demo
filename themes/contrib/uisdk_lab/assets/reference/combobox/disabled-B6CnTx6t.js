import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`},{value:`be`,label:`Belgium`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`},{value:`fi`,label:`Finland`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`gr`,label:`Greece`},{value:`jp`,label:`Japan`},{value:`nl`,label:`Netherlands`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`},{value:`ch`,label:`Switzerland`}],i=e=>r.find(t=>t.value===e)?.label??e,a=[{label:`Billing country`,attributes:`default-value="fr" disabled`},{label:`Shipping from`,attributes:`default-value="fr" read-only`},{label:`Shipping to`,attributes:``}];function o(o){o.innerHTML=`
    <div data-slot="stack">
      ${a.map(i=>`
            <ui-combobox ${i.attributes}>
              <div data-slot="stack">
                <ui-combobox-label>${i.label}</ui-combobox-label>
                <div data-slot="row">
                  <ui-combobox-input>
                    <input placeholder="Search countries…" />
                  </ui-combobox-input>
                  <ui-combobox-trigger>
                    <button aria-label="Show countries">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
                  </ui-combobox-trigger>
                </div>
              </div>
              <ui-combobox-content hidden>
                <ui-combobox-empty>No countries found.</ui-combobox-empty>
                <ui-combobox-list>
                  ${r.map(n=>`
                        <ui-combobox-item value="${n.value}" label="${n.label}" ${n.value===`dk`?`disabled`:``}>
                          ${n.label}
                          <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                        </ui-combobox-item>
                      `).join(``)}
                </ui-combobox-list>
              </ui-combobox-content>
            </ui-combobox>
          `).join(``)}
    </div>
  `;for(let e of o.querySelectorAll(`ui-combobox`))e.itemToLabel=i}export{o as mount};