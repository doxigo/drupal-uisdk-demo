import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";var e=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}];function t(t){let n=`comment-${crypto.randomUUID()}`;t.innerHTML=`
    <ui-trigger-menu>
      <ui-field id="${n}">
        <ui-field-label>Comment</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ to mention someone…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content
        side="top"
        align="start"
        side-offset="8"
        align-offset="-5"
        collision-padding="16"
        anchor="#${n}"
        container="#${n}"
        keep-mounted
      >
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `,t.querySelector(`ui-trigger-menu`).triggers=[{char:`@`,items:e}]}export{t as mount};