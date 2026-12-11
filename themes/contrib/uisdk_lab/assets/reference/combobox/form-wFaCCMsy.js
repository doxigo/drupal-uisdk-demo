import"../chunks/combobox-DhS9cUL5.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/x-B0bUUmIE.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`at`,label:`Austria`},{value:`be`,label:`Belgium`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`cl`,label:`Chile`},{value:`dk`,label:`Denmark`},{value:`fi`,label:`Finland`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`gr`,label:`Greece`},{value:`jp`,label:`Japan`},{value:`nl`,label:`Netherlands`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`},{value:`ch`,label:`Switzerland`}],o=e=>a.find(t=>t.value===e)?.label??e,s=[`Design`,`Engineering`,`Marketing`,`Research`,`Sales`];function c(c){c.innerHTML=`
    <form data-slot="stack">
      <ui-field name="country">
        <ui-field-label>Country</ui-field-label>
        <ui-combobox required>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Search countries…" />
            </ui-combobox-input>
            <ui-combobox-trigger>
              <button aria-label="Show countries">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
            </ui-combobox-trigger>
          </div>
          <ui-combobox-content hidden>
            <ui-combobox-empty>No countries found.</ui-combobox-empty>
            <ui-combobox-list>
              ${a.map(n=>`
                    <ui-combobox-item value="${n.value}" label="${n.label}">
                      ${n.label}
                      <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join(``)}
            </ui-combobox-list>
          </ui-combobox-content>
        </ui-combobox>
        <ui-field-description>Where we ship your order.</ui-field-description>
        <div>
          <ui-field-error match="valueMissing">Choose a country.</ui-field-error>
        </div>
      </ui-field>
      <ui-field name="interests">
        <ui-field-label>Interests</ui-field-label>
        <ui-combobox multiple default-value="Design">
          <ui-combobox-chips>
            <ui-combobox-input>
              <input placeholder="Add interests…" />
            </ui-combobox-input>
          </ui-combobox-chips>
          <ui-combobox-content hidden>
            <ui-combobox-list>
              ${s.map(n=>`
                    <ui-combobox-item value="${n}">
                      ${n}
                      <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join(``)}
            </ui-combobox-list>
          </ui-combobox-content>
          <template>
            <ui-combobox-chip>
              <ui-combobox-chip-remove>
                <button type="button">${e(r,{"aria-hidden":`true`}).outerHTML}</button>
              </ui-combobox-chip-remove>
            </ui-combobox-chip>
          </template>
        </ui-combobox>
      </ui-field>
      <div data-slot="row">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `,c.querySelector(`ui-combobox`).itemToLabel=e=>o(e);let l=c.querySelector(`form`);l.addEventListener(`submit`,e=>{e.preventDefault();let t=[...new FormData(l)].map(([e,t])=>`${e}=${t}`);i(c,`Submitted ${t.join(`&`)}`)})}export{c as mount};