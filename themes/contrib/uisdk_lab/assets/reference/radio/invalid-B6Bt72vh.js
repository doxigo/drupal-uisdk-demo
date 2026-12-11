import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`email`,label:`Email only`},{value:`sms`,label:`SMS only`},{value:`both`,label:`Email and SMS`}];function n(n){n.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Order updates</ui-field-label>
        <ui-field-description>Choose how we tell you about your orders.</ui-field-description>
        <ui-radio-group name="updates" required>
          ${t.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                </label>
              `).join(``)}
        </ui-radio-group>
        <ui-field-error>Choose how to get order updates.</ui-field-error>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Save</button>
      </div>
    </form>
  `;let r=n.querySelector(`form`);r.addEventListener(`submit`,t=>{t.preventDefault(),e(n,`Saved updates=${new FormData(r).get(`updates`)}`)})}export{n as mount};