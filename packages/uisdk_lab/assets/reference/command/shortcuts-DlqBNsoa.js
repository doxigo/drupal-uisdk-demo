import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,t as n}from"../chunks/user-BTvvbjMF.js";import{t as r}from"../chunks/settings-dpXvbWhu.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[{value:`profile`,label:`Profile`,icon:n,shortcut:`mod+p`},{value:`billing`,label:`Billing`,icon:t,shortcut:`mod+b`},{value:`settings`,label:`Settings`,icon:r,shortcut:`mod+s`}];function o(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search settings" placeholder="Search settings…" />
        </ui-command-input>
        <ui-command-list>
          <ui-command-group>
            <ui-command-group-label>Settings</ui-command-group-label>
            ${a.map(t=>`
                  <ui-command-item value="${t.value}" shortcut="${t.shortcut}">
                    <ui-command-item-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
                    <span>${t.label}</span>
                    <ui-command-shortcut></ui-command-shortcut>
                  </ui-command-item>
                `).join(``)}
          </ui-command-group>
        </ui-command-list>
      </ui-command>
    </div>
  `,t.querySelector(`ui-command`).addEventListener(`action`,e=>i(t,`Ran ${e.detail.value}`))}export{o as mount};