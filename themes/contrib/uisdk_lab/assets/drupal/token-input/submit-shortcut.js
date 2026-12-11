import{b as t}from"../chunks/chunk-2GAAPPZI.js";import{a as i}from"../chunks/chunk-M6JXTHZX.js";function r(e){e.hasChildNodes()||(e.innerHTML=`
    <form>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-token-input submit-shortcut="mod+enter">
          <ui-token-input-editor placeholder="Write a message\u2026"></ui-token-input-editor>
        </ui-token-input>
      </ui-field>
    </form>
  `);let u=e.querySelector("ui-token-input");e.querySelector("form").addEventListener("submit",n=>{n.preventDefault(),i(e,`Sent ${t(u.value)}`)})}export{r as mount};
