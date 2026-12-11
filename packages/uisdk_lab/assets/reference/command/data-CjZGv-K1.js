import"../chunks/command-7W_rGIe2.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{type:`group`,label:`Navigation`,items:[{value:`home`,label:`Go home`,keywords:[`start`]},{value:`inbox`,label:`Open inbox`,shortcut:`mod+i`}]},{type:`separator`},{type:`group`,label:`Preferences`,items:[{value:`theme`,label:`Change theme…`,items:[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}]},{value:`language`,label:`Change language…`,items:[`English`,`Français`,`Deutsch`,`日本語`]},{value:`sign-out`,label:`Sign out`,shortcut:`mod+shift+q`}]}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" placeholder="Type a command…" />
        </ui-command-input>
        <ui-command-empty>No results found.</ui-command-empty>
        <template>
          <ui-command-list>
            <ui-command-group>
              <ui-command-group-label></ui-command-group-label>
              <ui-command-item>
                <ui-command-shortcut></ui-command-shortcut>
              </ui-command-item>
            </ui-command-group>
            <ui-command-separator></ui-command-separator>
          </ui-command-list>
        </template>
      </ui-command>
    </div>
  `;let r=n.querySelector(`ui-command`);r.items=t,r.addEventListener(`action`,t=>e(n,`Ran ${t.detail.value}`))}export{n as mount};