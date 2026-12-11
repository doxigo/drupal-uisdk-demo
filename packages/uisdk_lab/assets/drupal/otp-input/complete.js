import{a as i}from"../chunks/chunk-M6JXTHZX.js";function l(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>Verification code</ui-field-label>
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
  `),t.querySelector("ui-otp-input").addEventListener("valuecommit",u=>{let{value:o,reason:p}=u.detail;i(t,`Checking ${o} (${p})`)})}export{l as mount};
