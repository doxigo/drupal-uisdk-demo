import{a as i}from"../chunks/chunk-M6JXTHZX.js";function a(t){t.hasChildNodes()||(t.innerHTML=`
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
  `);let e=t.querySelector("form");e.addEventListener("submit",u=>{u.preventDefault(),i(t,`Subscribed ${new FormData(e).get("email")}`)})}export{a as mount};
