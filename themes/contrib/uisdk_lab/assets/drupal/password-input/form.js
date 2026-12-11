import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{D as n,E as o,a as e}from"../chunks/chunk-V4LHUZ3D.js";function m(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <form data-slot="stack" id="sign-in">
        <ui-field name="email">
          <ui-field-label>Email</ui-field-label>
          <ui-input><input type="email" required autocomplete="username" /></ui-input>
        </ui-field>
      </form>
      <ui-field>
        <ui-field-label>Password</ui-field-label>
        <ui-password-input name="password" form="sign-in" required>
          <input />
          <ui-password-input-toggle>
            <button aria-label="Show password">
              ${e(o,{"aria-hidden":"true"}).outerHTML}
              ${e(n,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-password-input-toggle>
        </ui-password-input>
      </ui-field>
      <div data-slot="row">
        <button type="submit" form="sign-in" data-variant="solid">Sign In</button>
        <button type="reset" form="sign-in">Reset</button>
      </div>
    </div>
  `);let t=i.querySelector("form");t.addEventListener("submit",u=>{u.preventDefault();let a=new FormData(t),s=String(a.get("password")).length;r(i,`Signed in as ${a.get("email")}, with a password of ${s} characters`)})}export{m as mount};
