import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{value:`en`,label:`English`},{value:`fr`,label:`French`},{value:`de`,label:`German`},{value:`ja`,label:`Japanese`},{value:`pt`,label:`Portuguese`},{value:`es`,label:`Spanish`}];function a(e){let t=e.map(e=>i.find(t=>t.value===e)?.label??e);return t.length===0?`Select languages`:t.length>2?`${t[0]} and ${t.length-1} more`:t.join(`, `)}function o(o){o.innerHTML=`
    <ui-field>
      <ui-field-label>Languages</ui-field-label>
      <ui-select multiple default-value="en, ja" placeholder="Select languages">
        <ui-select-trigger>
          <button>
            <ui-select-value>${a([`en`,`ja`])}</ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${i.map(n=>`
                <ui-select-item value="${n.value}">
                  ${n.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `;let s=o.querySelector(`ui-select-value`);o.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=e.detail.value;s.textContent=a(t),r(o,`value: ${JSON.stringify(t)}`)})}export{o as mount};