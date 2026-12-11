import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/search-Dnq0diJq.js";var i=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`},{value:`be`,label:`Belgium`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`},{value:`fi`,label:`Finland`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`gr`,label:`Greece`},{value:`jp`,label:`Japan`},{value:`nl`,label:`Netherlands`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`},{value:`ch`,label:`Switzerland`}],a=e=>i.find(t=>t.value===e)?.label??e;function o(o){o.innerHTML=`
    <ui-combobox default-value="jp">
      <ui-combobox-trigger>
        <button id="combobox-popup-button" aria-label="Country">
          <span>Japan</span>
          ${e(n,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-combobox-trigger>
      <ui-combobox-content hidden anchor="#combobox-popup-button">
        <div data-slot="row">
          ${e(r,{"aria-hidden":`true`}).outerHTML}
          <ui-combobox-input>
            <input autofocus aria-label="Search countries" placeholder="Search…" />
          </ui-combobox-input>
        </div>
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
  `;let s=o.querySelector(`ui-combobox`),c=o.querySelector(`#combobox-popup-button`);s.itemToLabel=a,s.addEventListener(`valuechange`,e=>{let{value:t}=e.detail;c.querySelector(`span`).textContent=t?a(t):`Select a country`}),s.addEventListener(`openchange`,e=>{e.detail.value&&(s.query=``)}),s.addEventListener(`openchangecomplete`,e=>{e.detail.value||c.focus()})}export{o as mount};