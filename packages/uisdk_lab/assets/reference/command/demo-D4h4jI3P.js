import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,t as n}from"../chunks/face-slightly-smiling-CsgKcJ9Q.js";import{t as r}from"../chunks/calendar-BeX_7Dgq.js";import{n as i,t as a}from"../chunks/user-BTvvbjMF.js";import{t as o}from"../chunks/search-Dnq0diJq.js";import{t as s}from"../chunks/settings-dpXvbWhu.js";var c=[{value:`calendar`,label:`Calendar`,icon:r},{value:`emoji`,label:`Search Emoji`,icon:n},{value:`calculator`,label:`Calculator`,icon:t,disabled:!0}],l=[{value:`profile`,label:`Profile`,icon:a,shortcut:`mod+p`},{value:`billing`,label:`Billing`,icon:i,shortcut:`mod+b`},{value:`settings`,label:`Settings`,icon:s,shortcut:`mod+s`}];function u(t){t.innerHTML=`
    <ui-command>
      <div data-slot="row">
          ${e(o,{"aria-hidden":`true`}).outerHTML}
          <ui-command-input>
            <input aria-label="Search commands" placeholder="Type a command or search…" />
          </ui-command-input>
      </div>
      <ui-command-empty>No results found.</ui-command-empty>
      <ui-command-list>
        <ui-command-group>
          <ui-command-group-label>Suggestions</ui-command-group-label>
          ${c.map(t=>`
                <ui-command-item value="${t.value}" ${t.disabled?`disabled`:``}>
                  <ui-command-item-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
                  <span>${t.label}</span>
                </ui-command-item>
              `).join(``)}
        </ui-command-group>
        <ui-command-separator></ui-command-separator>
        <ui-command-group>
          <ui-command-group-label>Settings</ui-command-group-label>
          ${l.map(t=>`
                <ui-command-item value="${t.value}" shortcut="${t.shortcut}">
                  <ui-command-item-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
                  <span>${t.label}</span>
                  <ui-command-shortcut></ui-command-shortcut>
                </ui-command-item>
              `).join(``)}
        </ui-command-group>
      </ui-command-list>
    </ui-command>
  `}export{u as mount};