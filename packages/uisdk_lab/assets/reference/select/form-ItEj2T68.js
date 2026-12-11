import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{value:`au`,label:`Australia`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`jp`,label:`Japan`},{value:`es`,label:`Spain`},{value:`se`,label:`Sweden`}],a=[`Design`,`Engineering`,`Marketing`,`Research`,`Sales`],o=[`Daily`,`Weekly`,`Monthly`],s=(n,r)=>`
  <ui-select-item value="${n}">
    ${r}
    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
  </ui-select-item>
`,c=`
  <ui-select-trigger>
    <button>
      <ui-select-value></ui-select-value>
      ${e(n,{"aria-hidden":`true`}).outerHTML}
    </button>
  </ui-select-trigger>
`;function l(e){e.innerHTML=`
    <div data-slot="stack">
      <form id="select-newsletter" data-slot="stack">
        <ui-field>
          <ui-field-label>Country</ui-field-label>
          <ui-select name="country" auto-complete="country" required placeholder="Select a country">
            ${c}
            <ui-select-content>
              ${i.map(e=>s(e.value,e.label)).join(``)}
            </ui-select-content>
          </ui-select>
        </ui-field>
        <ui-field>
          <ui-field-label>Topics</ui-field-label>
          <ui-select name="topics" multiple default-value="Design">
            ${c}
            <ui-select-content>
              ${a.map(e=>s(e,e)).join(``)}
            </ui-select-content>
          </ui-select>
        </ui-field>
      </form>
      <ui-field>
        <ui-field-label>Frequency</ui-field-label>
        <ui-select name="frequency" form="select-newsletter" default-value="Weekly">
          ${c}
          <ui-select-content>
            ${o.map(e=>s(e,e)).join(``)}
          </ui-select-content>
        </ui-select>
      </ui-field>
      <div data-slot="row">
        <button type="submit" form="select-newsletter" data-variant="solid">Save</button>
        <button type="reset" form="select-newsletter">Reset</button>
      </div>
    </div>
  `;let t=e.querySelector(`form`);t.addEventListener(`submit`,n=>{n.preventDefault();let i=[...new FormData(t)].map(([e,t])=>`${e}=${t}`);r(e,`Submitted ${i.join(`&`)}`)})}export{l as mount};