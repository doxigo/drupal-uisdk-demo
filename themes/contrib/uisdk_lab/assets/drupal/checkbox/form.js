import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as t}from"../chunks/chunk-V4LHUZ3D.js";function s(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-checkbox name="terms" value="yes" required>
          <ui-checkbox-indicator>
            ${i(t,{"aria-hidden":"true"}).outerHTML}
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
            ${i(t,{"aria-hidden":"true"}).outerHTML}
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
  `);let o=e.querySelector("form");o.addEventListener("submit",c=>{c.preventDefault();let d=[...new FormData(o)].map(([u,r])=>`${u}=${r}`);n(e,d.length?`Submitted ${d.join("&")}`:"Submitted nothing")})}export{s as mount};
