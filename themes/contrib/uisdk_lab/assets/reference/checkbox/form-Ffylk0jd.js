import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";function r(r){r.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-checkbox name="terms" value="yes" required>
          <ui-checkbox-indicator>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-checkbox-indicator>
        </ui-checkbox>
        <div data-slot="stack">
          <ui-field-label>Accept terms and conditions</ui-field-label>
          <ui-field-description>You agree to our Terms of Service and Privacy Policy.</ui-field-description>
        </div>
      </ui-field>
      <ui-field>
        <ui-checkbox name="newsletter" value="weekly" default-checked>
          <ui-checkbox-indicator>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-checkbox-indicator>
        </ui-checkbox>
        <div data-slot="stack">
          <ui-field-label>Send me the weekly newsletter</ui-field-label>
          <ui-field-description>Product news and tips, once a week. Unsubscribe anytime.</ui-field-description>
        </div>
      </ui-field>
      <div data-slot="row">
        <button type="submit">Create Account</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `;let i=r.querySelector(`form`);i.addEventListener(`submit`,e=>{e.preventDefault();let t=[...new FormData(i)].map(([e,t])=>`${e}=${t}`);n(r,t.length?`Submitted ${t.join(`&`)}`:`Submitted nothing`)})}export{r as mount};