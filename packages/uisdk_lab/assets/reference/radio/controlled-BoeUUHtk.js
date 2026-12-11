import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`starter`,label:`Starter`},{value:`pro`,label:`Pro`},{value:`team`,label:`Team`}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Choose Team</button>
      </div>
      <ui-field>
        <ui-field-label>Plan</ui-field-label>
        <ui-radio-group default-value="pro">
          ${t.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                </label>
              `).join(``)}
        </ui-radio-group>
      </ui-field>
    </div>
  `;let r=n.querySelector(`ui-radio-group`);n.querySelector(`[data-slot=controls] button`).addEventListener(`click`,()=>r.api.setValue(`team`)),r.addEventListener(`valuechange`,r=>{let{value:i,reason:a}=r.detail;e(n,`${t.find(e=>e.value===i)?.label??`None`} (${a})`)})}export{n as mount};