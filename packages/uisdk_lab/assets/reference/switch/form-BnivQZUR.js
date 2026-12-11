import"../chunks/field-hx8J33oV.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/switch-BUtzRxGL.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field-set>
        <fieldset>
          <legend>Email notifications</legend>
          <label data-slot="label">
            Product updates
            <ui-switch name="updates">
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
          <label data-slot="label">
            Security alerts
            <ui-switch name="security" default-checked>
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
          <label data-slot="label">
            Weekly digest
            <ui-switch name="digest" value="weekly" default-checked>
              <ui-switch-thumb></ui-switch-thumb>
            </ui-switch>
          </label>
        </fieldset>
      </ui-field-set>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Save</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `;let n=t.querySelector(`form`);n.addEventListener(`submit`,r=>{r.preventDefault();let i=[...new FormData(n)].map(([e,t])=>`${e}=${t}`);e(t,i.length?`Submitted ${i.join(`&`)}`:`Submitted nothing`)})}export{t as mount};