import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/arrow-left-DzwwkN3G.js";import{t as n}from"../chunks/moon-CqS8wJZY.js";import{t as r}from"../chunks/users-D-SIyexX.js";var i=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}],a=[{value:`design`,label:`Design`},{value:`engineering`,label:`Engineering`},{value:`marketing`,label:`Marketing`}];function o(o){o.innerHTML=`
    <ui-command>
      <div data-slot="row"></div>
      <ui-command-input>
        <input aria-label="Search commands" placeholder="What do you need?" />
      </ui-command-input>
      <ui-command-empty>No results found.</ui-command-empty>
      <ui-command-list>
        <ui-command-page>
          <ui-command-group>
            <ui-command-group-label>Workspace</ui-command-group-label>
            <ui-command-item value="theme" page="theme">
              <ui-command-item-icon>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
              Change theme…
            </ui-command-item>
            <ui-command-item value="teams" page="teams">
              <ui-command-item-icon>${e(r,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>
              Switch team…
            </ui-command-item>
          </ui-command-group>
        </ui-command-page>
        <ui-command-page value="theme">
          ${i.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join(``)}
        </ui-command-page>
        <ui-command-page value="teams">
          ${a.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join(``)}
        </ui-command-page>
      </ui-command-list>
    </ui-command>
  `;let s=o.querySelector(`ui-command`),c=s.querySelector(`div`),l=s.querySelector(`input`),u=s.querySelector(`ui-command-list`),d=document.createElement(`ui-command-item`);d.setAttribute(`value`,`back`),d.innerHTML=`<ui-command-item-icon mirror>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-command-item-icon>Go back`,s.addEventListener(`action`,e=>{e.detail.value===`back`&&s.api.pop()}),s.addEventListener(`pageschange`,e=>{let t=e.detail.value;c.innerHTML=t.map(e=>`<span data-slot="badge">${e}</span>`).join(``),l.placeholder=t.length?`Search… (Backspace to go back)`:`What do you need?`,t.length?d.isConnected||u.append(d):d.remove()})}export{o as mount};