import"../chunks/field-hx8J33oV.js";import"../chunks/otp-input-C5JmxMU4.js";function e(e){e.innerHTML=`
    <ui-field invalid>
      <ui-field-label>Verification code</ui-field-label>
      <ui-otp-input default-value="482913">
        <ui-otp-input-group>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
        </ui-otp-input-group>
      </ui-otp-input>
      <ui-field-error>That code has expired. Request a new one.</ui-field-error>
    </ui-field>
  `;let t=e.querySelector(`ui-field`);e.querySelector(`ui-otp-input`).addEventListener(`valuechange`,()=>{t.invalid=!1})}export{e as mount};