import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`ar`,label:`Argentina`,keywords:[`república argentina`]},{value:`au`,label:`Australia`,keywords:[`oz`]},{value:`at`,label:`Austria`,keywords:[`österreich`]},{value:`be`,label:`Belgium`,keywords:[`belgië`,`belgique`]},{value:`br`,label:`Brazil`,keywords:[`brasil`]},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`,keywords:[`danmark`]},{value:`fi`,label:`Finland`,keywords:[`suomi`]},{value:`fr`,label:`France`},{value:`de`,label:`Germany`,keywords:[`deutschland`]},{value:`gr`,label:`Greece`,keywords:[`hellas`,`ελλάδα`]},{value:`jp`,label:`Japan`,keywords:[`nippon`,`日本`]},{value:`nl`,label:`Netherlands`,keywords:[`holland`,`nederland`]},{value:`es`,label:`Spain`,keywords:[`españa`]},{value:`se`,label:`Sweden`,keywords:[`sverige`]},{value:`ch`,label:`Switzerland`,keywords:[`schweiz`,`suisse`,`svizzera`]}],r=e=>n.find(t=>t.value===e)?.label??e;function i(i){i.innerHTML=`
    <ui-combobox multiple default-value="fr, jp, se, de, ch">
      <div data-slot="stack">
        <ui-combobox-label>Countries</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-chips-overflow></ui-combobox-chips-overflow>
          <ui-combobox-input>
            <input placeholder="Add…" />
          </ui-combobox-input>
        </ui-combobox-chips>
        <p data-slot="hint"></p>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No countries found.</ui-combobox-empty>
        <ui-combobox-list>
          ${n.map(n=>`
                <ui-combobox-item value="${n.value}" label="${n.label}">
                  ${n.label}
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">×</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `;let a=i.querySelector(`ui-combobox`);a.itemToLabel=e=>r(e);let o=i.querySelector(`p`),s=new Intl.ListFormat(document.documentElement.lang||void 0,{type:`conjunction`}),c=e=>{let t=e.map(r);o.textContent=s.format(t.length>2?[...t.slice(0,2),`${t.length-2} more`]:t)};c([`fr`,`jp`,`se`,`de`,`ch`]),a.addEventListener(`valuechange`,e=>c(e.detail.value))}export{i as mount};