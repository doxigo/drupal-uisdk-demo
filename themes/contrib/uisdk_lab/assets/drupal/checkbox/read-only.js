import{a as e,k as t}from"../chunks/chunk-V4LHUZ3D.js";function c(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-checkbox name="two-factor" default-checked read-only>
        <ui-checkbox-indicator>
          ${e(t,{"aria-hidden":"true"}).outerHTML}
        </ui-checkbox-indicator>
      </ui-checkbox>
      <div data-slot="stack">
        <ui-field-label>Require two-factor authentication</ui-field-label>
        <ui-field-description>
          Your organization requires this setting.
        </ui-field-description>
      </div>
    </ui-field>
  `)}export{c as mount};
