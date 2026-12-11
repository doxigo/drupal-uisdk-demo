import"../chunks/field-Kum7hauH.js";import"../chunks/trigger-menu-B0l2wNRZ.js";var e=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}];function t(t){t.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ to mention someone…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <div data-slot="visually-hidden">
        <ui-trigger-menu-status></ui-trigger-menu-status>
      </div>
      <ui-trigger-menu-content>
        <ui-trigger-menu-empty>No one found</ui-trigger-menu-empty>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `,t.querySelector(`ui-trigger-menu`).triggers=[{char:`@`,type:`mention`,items:e}]}export{t as mount};