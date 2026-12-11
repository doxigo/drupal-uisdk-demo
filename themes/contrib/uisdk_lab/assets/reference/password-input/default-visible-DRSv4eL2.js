import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Wi-Fi password</ui-field-label>
      <ui-password-input name="wifi-password" default-visible default-value="maple-orbit-42">
        <input autocomplete="new-password" />
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${n(t,{"aria-hidden":`true`}).outerHTML}
            ${n(e,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <ui-field-description>Guests read it from here, so it starts shown.</ui-field-description>
    </ui-field>
  `}export{r as mount};