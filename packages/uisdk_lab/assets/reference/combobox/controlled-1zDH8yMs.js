import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`},{value:`be`,label:`Belgium`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`},{value:`fi`,label:`Finland`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`gr`,label:`Greece`},{value:`jp`,label:`Japan`},{value:`nl`,label:`Netherlands`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`},{value:`ch`,label:`Switzerland`}],a=e=>i.find(t=>t.value===e)?.label??e;function o(o){o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="value">Choose Japan</button>
        <button type="button" data-action="open">Open</button>
      </div>
      <ui-combobox default-value="fr" debug>
        <div data-slot="stack">
          <ui-combobox-label>Country</ui-combobox-label>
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
            ${i.map(n=>`
                  <ui-combobox-item value="${n.value}" label="${n.label}">
                    ${n.label}
                    <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                  </ui-combobox-item>
                `).join(``)}
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    </div>
  `;let s=o.querySelector(`ui-combobox`);s.itemToLabel=e=>a(e),s.addEventListener(`valuechange`,e=>r(o,`value: ${e.detail.value} (${e.detail.reason})`)),s.addEventListener(`querychange`,e=>r(o,`query: “${e.detail.value}” (${e.detail.reason})`)),s.addEventListener(`openchange`,e=>r(o,`open: ${e.detail.value} (${e.detail.reason})`)),o.querySelector(`[data-action=value]`).addEventListener(`click`,()=>s.value=`jp`),o.querySelector(`[data-action=open]`).addEventListener(`click`,()=>s.open=!0)}export{o as mount};