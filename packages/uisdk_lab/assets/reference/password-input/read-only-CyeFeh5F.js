import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Recovery key</ui-field-label>
      <ui-password-input name="recovery-key" read-only default-value="7Hq2-vX9p-Lm4c">
        <input autocomplete="off" />
        <ui-password-input-toggle>
          <button aria-label="Show recovery key">
            ${n(t,{"aria-hidden":`true`}).outerHTML}
            ${n(e,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <ui-field-description>Keep it somewhere safe. You can show it, but not change it.</ui-field-description>
    </ui-field>
  `}export{r as mount};