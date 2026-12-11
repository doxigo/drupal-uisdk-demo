import"../chunks/combobox-DhS9cUL5.js";import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`ar`,label:`Argentina`,keywords:[`república argentina`]},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`,keywords:[`österreich`]},{value:`be`,label:`Belgium`,keywords:[`belgië`,`belgique`]},{value:`br`,label:`Brazil`,keywords:[`brasil`]},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`,keywords:[`danmark`]},{value:`fi`,label:`Finland`,keywords:[`suomi`]},{value:`fr`,label:`France`},{value:`de`,label:`Germany`,keywords:[`deutschland`]},{value:`gr`,label:`Greece`,keywords:[`hellas`,`ελλάδα`]},{value:`jp`,label:`Japan`,keywords:[`nippon`,`日本`]},{value:`nl`,label:`Netherlands`,keywords:[`holland`,`nederland`]},{value:`es`,label:`Spain`,keywords:[`españa`]},{value:`se`,label:`Sweden`,keywords:[`sverige`]},{value:`ch`,label:`Switzerland`,keywords:[`schweiz`,`suisse`,`svizzera`]}];function i(e,t){let n=0;for(let r of e.label.toLowerCase())r===t[n]?.toLowerCase()&&n++;return n===t.length}var a=[{value:`contains`,label:`Contains`},{value:`startsWith`,label:`Starts with`},{value:`fuzzy`,label:`Fuzzy`}];function o(o){o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="contains">
          <ui-select-label>Filter</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${a.map(n=>`
                  <ui-select-item value="${n.value}">
                    ${n.label}
                    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-combobox filter="contains">
        <div data-slot="stack">
          <ui-combobox-label>Country</ui-combobox-label>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Try “an”, “swd” or “deutschland”" />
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
                  <ui-combobox-item value="${n.value}" label="${n.label}"${n.keywords?` keywords="${n.keywords.join(`,`)}"`:``}>
                    ${n.label}
                    <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                  </ui-combobox-item>
                `).join(``)}
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    </div>
  `;let s=o.querySelector(`ui-combobox`);o.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=e.detail.value;t&&(t===`fuzzy`?s.filter=i:(s.filter=void 0,s.setAttribute(`filter`,String(t))))})}export{o as mount};