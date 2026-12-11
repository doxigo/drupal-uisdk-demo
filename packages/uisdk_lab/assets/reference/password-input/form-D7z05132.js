import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import"../chunks/input-DcMxCt4y.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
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
              ${n(t,{"aria-hidden":`true`}).outerHTML}
              ${n(e,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-password-input-toggle>
        </ui-password-input>
      </ui-field>
      <div data-slot="row">
        <button type="submit" form="sign-in" data-variant="solid">Sign In</button>
        <button type="reset" form="sign-in">Reset</button>
      </div>
    </div>
  `;let a=i.querySelector(`form`);a.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(a),n=String(t.get(`password`)).length;r(i,`Signed in as ${t.get(`email`)}, with a password of ${n} characters`)})}export{i as mount};