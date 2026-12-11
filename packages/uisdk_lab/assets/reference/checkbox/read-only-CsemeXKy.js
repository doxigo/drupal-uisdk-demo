import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/checkbox-CDxhCfLY.js";function n(n){n.innerHTML=`
    <ui-field>
      <ui-checkbox name="two-factor" default-checked read-only>
        <ui-checkbox-indicator>
          ${e(t,{"aria-hidden":`true`}).outerHTML}
        </ui-checkbox-indicator>
      </ui-checkbox>
      <div data-slot="stack">
        <ui-field-label>Require two-factor authentication</ui-field-label>
        <ui-field-description>
          Your organization requires this setting.
        </ui-field-description>
      </div>
    </ui-field>
  `}export{n as mount};