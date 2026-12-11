import"../chunks/command-7W_rGIe2.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}];function n(n){n.innerHTML=`
    <ui-command default-value="dark" default-pages="theme">
      <ui-command-input>
        <input aria-label="Search themes" placeholder="Search themes…" />
      </ui-command-input>
      <ui-command-list>
        <ui-command-page>
          <ui-command-item value="theme" page="theme">Change theme…</ui-command-item>
        </ui-command-page>
        <ui-command-page value="theme">
          ${t.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join(``)}
        </ui-command-page>
      </ui-command-list>
    </ui-command>
  `;let r=n.querySelector(`ui-command`);r.addEventListener(`valuechange`,t=>e(n,`Highlighted ${t.detail.value??`nothing`} (${t.detail.reason})`)),r.addEventListener(`querychange`,t=>e(n,`Query “${t.detail.value}” (${t.detail.reason})`)),r.addEventListener(`pageschange`,t=>e(n,`Pages [${t.detail.value.join(`, `)}] (${t.detail.reason})`)),r.addEventListener(`action`,t=>e(n,`Ran ${t.detail.value}`))}export{n as mount};