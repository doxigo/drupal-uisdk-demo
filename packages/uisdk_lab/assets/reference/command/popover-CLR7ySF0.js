import"../chunks/command-7W_rGIe2.js";import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,t as n}from"../chunks/face-slightly-smiling-CsgKcJ9Q.js";import{t as r}from"../chunks/calendar-BeX_7Dgq.js";import{n as i,t as a}from"../chunks/user-BTvvbjMF.js";import{t as o}from"../chunks/search-Dnq0diJq.js";import{t as s}from"../chunks/settings-dpXvbWhu.js";import{log as c}from"../shared/log-DJU3a264.js";var l=[{value:`calendar`,label:`Calendar`,icon:r},{value:`emoji`,label:`Search Emoji`,icon:n},{value:`calculator`,label:`Calculator`,icon:t,disabled:!0},{value:`profile`,label:`Profile`,icon:a},{value:`billing`,label:`Billing`,icon:i},{value:`settings`,label:`Settings`,icon:s}];function u(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-popover>
        <ui-popover-trigger>
          <button>Actions</button>
        </ui-popover-trigger>
        <ui-popover-content hidden>
          <ui-command>
            <div data-slot="row">
              ${e(o,{"aria-hidden":`true`}).outerHTML}
              <ui-command-input>
                <input aria-label="Search actions" placeholder="Search actions…" />
              </ui-command-input>
            </div>
            <ui-command-empty>No results found.</ui-command-empty>
            <ui-command-list>
              <ui-command-group>
                <ui-command-group-label>Suggestions</ui-command-group-label>
                ${l.map(t=>`
                      <ui-command-item value="${t.value}" ${t.disabled?`disabled`:``}>
                        <ui-command-item-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
                        ${t.label}
                      </ui-command-item>
                    `).join(``)}
              </ui-command-group>
            </ui-command-list>
          </ui-command>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let n=t.querySelector(`ui-popover`),r=t.querySelector(`ui-command`);r.addEventListener(`action`,e=>{c(t,`Ran ${e.detail.value}`),r.query=``,n.open=!1})}export{u as mount};