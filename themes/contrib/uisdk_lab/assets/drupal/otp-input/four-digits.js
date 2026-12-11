function i(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>PIN</ui-field-label>
      <ui-otp-input max-length="4" text-align="center">
        <ui-otp-input-group>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
          <ui-otp-input-slot></ui-otp-input-slot>
        </ui-otp-input-group>
      </ui-otp-input>
    </ui-field>
  `)}export{i as mount};
