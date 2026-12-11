import"../chunks/field-hx8J33oV.js";import"../chunks/input-DcMxCt4y.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/button-BCnIAjrq.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Email</ui-field-label>
        <ui-input>
          <input name="email" type="email" value="ada@example.com" />
        </ui-input>
      </ui-field>
      <div data-slot="row">
        <ui-button><button type="submit">Subscribe</button></ui-button>
        <ui-button><button type="reset">Reset</button></ui-button>
      </div>
    </form>
  `;let n=t.querySelector(`form`);n.addEventListener(`submit`,r=>{r.preventDefault(),e(t,`Subscribed ${new FormData(n).get(`email`)}`)})}export{t as mount};