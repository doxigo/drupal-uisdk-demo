import"../chunks/field-hx8J33oV.js";import{n as e}from"../chunks/caret-COxNZv6a.js";import"../chunks/trigger-menu-BzI6c2XR.js";var t=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}];function n(n){n.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Notes</ui-field-label>
        <textarea placeholder="Type @ to mention someone…"></textarea>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list></ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `;let r=n.querySelector(`ui-trigger-menu`);r.editor=e(n.querySelector(`textarea`)),r.triggers=[{char:`@`,items:t}]}export{n as mount};