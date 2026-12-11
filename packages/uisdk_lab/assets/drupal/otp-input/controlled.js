import{a as i}from"../chunks/chunk-M6JXTHZX.js";function l(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>One-time password</ui-field-label>
      <ui-otp-input>
        <ui-otp-input-group>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
        </ui-otp-input-group>
      </ui-otp-input>
    </ui-field>
  `),t.querySelector("ui-otp-input").addEventListener("valuechange",u=>{let{value:p,reason:o}=u.detail;i(t,`${p||"Empty"} (${o})`)})}export{l as mount};
