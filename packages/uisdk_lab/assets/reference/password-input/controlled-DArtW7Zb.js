import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Password</ui-field-label>
      <ui-password-input name="password">
        <input />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${n(t,{"aria-hidden":`true`}).outerHTML}
            ${n(e,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
    </ui-field>
  `,i.querySelector(`ui-password-input`).addEventListener(`visiblechange`,e=>{let{value:t,reason:n}=e.detail;r(i,`${t?`Shown`:`Hidden`} (${n})`)})}export{i as mount};