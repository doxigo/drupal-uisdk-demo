import"../chunks/field-hx8J33oV.js";import"../chunks/otp-input-C5JmxMU4.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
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
  `,t.querySelector(`ui-otp-input`).addEventListener(`valuecommit`,n=>{let{value:r,reason:i}=n.detail;e(t,`Checking ${r} (${i})`)})}export{t as mount};