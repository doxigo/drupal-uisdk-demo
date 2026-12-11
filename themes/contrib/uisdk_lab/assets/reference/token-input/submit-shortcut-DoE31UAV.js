import"../chunks/field-hx8J33oV.js";import{n as e}from"../chunks/token-input-CnVDoNJf.js";import{log as t}from"../shared/log-DJU3a264.js";function n(n){n.innerHTML=`
    <form>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-token-input submit-shortcut="mod+enter">
          <ui-token-input-editor placeholder="Write a message…"></ui-token-input-editor>
        </ui-token-input>
      </ui-field>
    </form>
  `;let r=n.querySelector(`ui-token-input`);n.querySelector(`form`).addEventListener(`submit`,i=>{i.preventDefault(),t(n,`Sent ${e(r.value)}`)})}export{n as mount};