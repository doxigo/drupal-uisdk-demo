import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`mon`,label:`Monday`},{value:`tue`,label:`Tuesday`},{value:`wed`,label:`Wednesday`},{value:`thu`,label:`Thursday`},{value:`fri`,label:`Friday`},{value:`sat`,label:`Saturday`},{value:`sun`,label:`Sunday`}],i=[`mon`,`tue`,`wed`,`thu`,`fri`];function a(a){a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="weekdays">Select Weekdays</button>
        <button type="button" data-action="clear">Clear</button>
      </div>
      <h3 id="controlled-days">Working days</h3>
      <ui-checkbox-group aria-labelledby="controlled-days" default-value="mon,tue">
        ${r.map(n=>`
              <label data-slot="label">
                <ui-checkbox value="${n.value}">
                  <ui-checkbox-indicator>
                    ${e(t,{"aria-hidden":`true`}).outerHTML}
                  </ui-checkbox-indicator>
                </ui-checkbox>
                ${n.label}
              </label>
            `).join(``)}
      </ui-checkbox-group>
    </div>
  `;let o=a.querySelector(`ui-checkbox-group`);a.querySelector(`[data-action="weekdays"]`).addEventListener(`click`,()=>o.api.setValue(i)),a.querySelector(`[data-action="clear"]`).addEventListener(`click`,()=>o.api.setValue([])),o.addEventListener(`valuechange`,e=>{let{value:t,reason:i}=e.detail,o=r.filter(e=>t.includes(e.value)).map(e=>e.label);n(a,`${o.join(`, `)||`No days`} (${i})`)})}export{a as mount};