import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`standard`,label:`Standard`,detail:`Free, 5 to 7 days`},{value:`express`,label:`Express`,detail:`$9, 2 days`},{value:`overnight`,label:`Overnight`,detail:`$24, next day`}];function n(n){let r=crypto.randomUUID();n.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Shipping speed</ui-field-label>
        <ui-radio-group name="shipping" form="${r}-checkout" required default-value="standard">
          ${t.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                  <span data-slot="hint">(${e.detail})</span>
                </label>
              `).join(``)}
        </ui-radio-group>
      </ui-field>
      <form data-slot="row" id="${r}-checkout">
        <button type="submit" data-variant="solid">Continue</button>
        <button type="reset">Reset</button>
      </form>
    </div>
  `;let i=n.querySelector(`form`);i.addEventListener(`submit`,t=>{t.preventDefault(),e(n,`Submitted shipping=${new FormData(i).get(`shipping`)}`)})}export{n as mount};