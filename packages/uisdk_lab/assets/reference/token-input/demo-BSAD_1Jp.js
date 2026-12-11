import"../chunks/field-Kum7hauH.js";import"../chunks/token-input-DXVVyEzW.js";import"../chunks/trigger-menu-B0l2wNRZ.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/x-B0bUUmIE.js";var n=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}];function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Message</ui-field-label>
      <ui-token-input>
        <ui-token-input-editor placeholder="Type @ to mention someone…"></ui-token-input-editor>
        <template>
          <ui-token-input-token>
            <span data-token-label></span>
            <ui-token-input-token-remove>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-token-input-token-remove>
          </ui-token-input-token>
        </template>
        <ui-trigger-menu>
          <ui-trigger-menu-content>
            <ui-trigger-menu-list></ui-trigger-menu-list>
          </ui-trigger-menu-content>
        </ui-trigger-menu>
      </ui-token-input>
    </ui-field>
  `,r.querySelector(`ui-trigger-menu`).triggers=[{char:`@`,type:`mention`,items:n}]}export{r as mount};