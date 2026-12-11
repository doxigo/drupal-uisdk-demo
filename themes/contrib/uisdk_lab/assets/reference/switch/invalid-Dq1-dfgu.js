import"../chunks/field-hx8J33oV.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/switch-BUtzRxGL.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <div data-slot="row">
          <div data-slot="stack">
            <ui-field-label>Two-factor authentication</ui-field-label>
            <ui-field-description>Required for admins of this workspace.</ui-field-description>
          </div>
          <ui-switch name="two-factor" required>
            <ui-switch-thumb></ui-switch-thumb>
          </ui-switch>
        </div>
        <ui-field-error match="valueMissing">Turn this on to continue.</ui-field-error>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Continue</button>
      </div>
    </form>
  `;let n=t.querySelector(`form`);n.addEventListener(`submit`,r=>{r.preventDefault(),e(t,`Submitted two-factor=${new FormData(n).get(`two-factor`)}`)})}export{t as mount};