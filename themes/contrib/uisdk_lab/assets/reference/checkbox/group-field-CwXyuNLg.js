import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`email`,label:`Email`},{value:`sms`,label:`SMS`},{value:`push`,label:`Push notifications`}];function i(i){i.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Notifications</ui-field-label>
        <ui-field-description>Choose how we tell you about your orders.</ui-field-description>
        <ui-checkbox-group name="notifications" required>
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
        <div>
          <ui-field-error>Choose at least one way to be notified.</ui-field-error>
        </div>
      </ui-field>
      <button type="submit">Save</button>
    </form>
  `;let a=i.querySelector(`form`);a.addEventListener(`submit`,e=>{e.preventDefault();let t=[...new FormData(a)].map(([e,t])=>`${e}=${t}`);n(i,`Saved ${t.join(`&`)}`)})}export{i as mount};