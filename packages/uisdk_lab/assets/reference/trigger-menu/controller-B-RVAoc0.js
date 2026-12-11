import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Mention</button>
        <button type="button">Insert Date</button>
      </div>
      <ui-trigger-menu>
        <ui-field>
          <ui-field-label>Message</ui-field-label>
          <ui-trigger-menu-input>
            <textarea placeholder="Write a message…"></textarea>
          </ui-trigger-menu-input>
        </ui-field>
        <ui-trigger-menu-content>
          <ui-trigger-menu-list></ui-trigger-menu-list>
        </ui-trigger-menu-content>
      </ui-trigger-menu>
    </div>
  `;let r=n.querySelector(`ui-trigger-menu`),i=r.api;r.triggers=[{char:`@`,items:t}];let[a,o]=n.querySelectorAll(`button`);n.querySelector(`[data-slot=controls]`).addEventListener(`mousedown`,e=>e.preventDefault()),a.addEventListener(`click`,async()=>{let t=await i.open({trigger:`@`});e(n,`Closed (${t.reason})`)}),o.addEventListener(`click`,()=>i.insert((/* @__PURE__ */ new Date()).toLocaleDateString(`en-US`,{month:`long`,day:`numeric`})))}export{n as mount};