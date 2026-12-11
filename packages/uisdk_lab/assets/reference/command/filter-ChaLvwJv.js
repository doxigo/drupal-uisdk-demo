import"../chunks/command-7W_rGIe2.js";import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{label:`Home`},{label:`Inbox`,keywords:[`mail`,`messages`]},{label:`Documents`},{label:`Downloads`},{label:`New file`},{label:`New folder`},{label:`Copy`},{label:`Paste`},{label:`Delete`,keywords:[`remove`,`trash`]},{label:`Zoom in`},{label:`Zoom out`},{label:`Search emoji`,keywords:[`smiley`,`face`]},{label:`Keyboard shortcuts`,keywords:[`hotkeys`]},{label:`Settings`,keywords:[`preferences`]}],i=[{value:`fuzzy`,label:`Fuzzy`},{value:`contains`,label:`Contains`},{value:`startsWith`,label:`Starts with`},{value:`words`,label:`Words`}];function a(e,t){return t.toLowerCase().split(/\s+/).every(t=>e.label.toLowerCase().split(` `).some(e=>e.startsWith(t)))}function o(o){o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="fuzzy">
          <ui-select-label>Filter</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${i.map(n=>`
                  <ui-select-item value="${n.value}">
                    ${n.label}
                    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" placeholder="Try “nf”, “zo in” or “smiley”" />
        </ui-command-input>
        <ui-command-empty>No results found.</ui-command-empty>
        <ui-command-list>
          ${r.map(e=>`<ui-command-item value="${e.label}"${e.keywords?` keywords="${e.keywords.join(`,`)}"`:``}>${e.label}</ui-command-item>`).join(``)}
        </ui-command-list>
      </ui-command>
    </div>
  `;let s=o.querySelector(`ui-command`);o.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=e.detail.value;t&&(s.filter=t===`words`?a:t)})}export{o as mount};