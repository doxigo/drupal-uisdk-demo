import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/users-D-SIyexX.js";var n=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`,disabled:!0}];function r(r){r.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ and a first name…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list>
          <ui-trigger-menu-group>
            <ui-trigger-menu-group-label>People</ui-trigger-menu-group-label>
            ${n.map(e=>`
                  <ui-trigger-menu-item value="${e.value}" label="${e.label}"${e.disabled?` disabled`:``}>
                    ${e.label}
                    <span data-slot="hint">${e.disabled?`Deactivated`:`@${e.value}`}</span>
                  </ui-trigger-menu-item>`).join(``)}
          </ui-trigger-menu-group>
          <ui-trigger-menu-separator></ui-trigger-menu-separator>
          <ui-trigger-menu-item value="here" label="here" keywords="everyone,channel">
            <ui-trigger-menu-item-icon>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-trigger-menu-item-icon>
            Notify everyone here
          </ui-trigger-menu-item>
        </ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `;let i=r.querySelector(`ui-trigger-menu`);i.triggers=[{char:`@`,spaces:2,maxLength:30,pattern:/[\p{L}.'-]/u,filter:`startsWith`,insert:e=>`@${e.label.split(` `)[0]} `}],i.addEventListener(`itemselect`,e=>{e.detail.value===`here`&&e.detail.insert(`@here `)})}export{r as mount};