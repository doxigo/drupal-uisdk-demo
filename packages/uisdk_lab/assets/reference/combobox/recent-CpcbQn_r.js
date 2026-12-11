import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`ar`,label:`Argentina`,keywords:[`república argentina`]},{value:`au`,label:`Australia`,keywords:[`oz`]},{value:`at`,label:`Austria`,keywords:[`österreich`]},{value:`be`,label:`Belgium`,keywords:[`belgië`,`belgique`]},{value:`br`,label:`Brazil`,keywords:[`brasil`]},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`,keywords:[`danmark`]},{value:`fi`,label:`Finland`,keywords:[`suomi`]},{value:`fr`,label:`France`},{value:`de`,label:`Germany`,keywords:[`deutschland`]},{value:`gr`,label:`Greece`,keywords:[`hellas`,`ελλάδα`]},{value:`jp`,label:`Japan`,keywords:[`nippon`,`日本`]},{value:`nl`,label:`Netherlands`,keywords:[`holland`,`nederland`]},{value:`es`,label:`Spain`,keywords:[`españa`]},{value:`se`,label:`Sweden`,keywords:[`sverige`]},{value:`ch`,label:`Switzerland`,keywords:[`schweiz`,`suisse`,`svizzera`]}],i=[{type:`group`,label:`Recent`,items:[r[9],r[12],r[15]]}];function a(a){a.innerHTML=`
    <ui-combobox>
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
        <ui-combobox-list></ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-group>
          <ui-combobox-group-label></ui-combobox-group-label>
          <ui-combobox-item>
            <ui-combobox-item-text></ui-combobox-item-text>
            <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
        </ui-combobox-group>
      </template>
    </ui-combobox>
  `;let o=a.querySelector(`ui-combobox`);o.emptyItems=i,o.announcement=e=>e.type===`results`?`${e.count} countries match`:null,o.items=r}export{a as mount};