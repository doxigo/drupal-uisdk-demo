import"../chunks/command-7W_rGIe2.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="push">Open Themes</button>
        <button type="button" data-action="pop">Back</button>
        <button type="button" data-action="highlight">Highlight Dark</button>
        <button type="button" data-action="search">Search “li”</button>
        <button type="button" data-action="run">Run Highlighted</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" />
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
    </div>
  `;let r=n.querySelector(`ui-command`),i=r.api,a={push:()=>i.push(`theme`),pop:()=>i.pop(),highlight:()=>i.setValue(`dark`),search:()=>i.setQuery(`li`),run:()=>i.run(),focus:()=>i.focus()};for(let e of n.querySelectorAll(`[data-action]`))e.addEventListener(`click`,()=>a[e.dataset.action]());r.addEventListener(`action`,t=>e(n,`Ran ${t.detail.value}`))}export{n as mount};