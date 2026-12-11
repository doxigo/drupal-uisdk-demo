import{t as e}from"../chunks/shortcuts-Dmrm44IG.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{n,t as r}from"../chunks/italic-8MmPqwag.js";import{t as i}from"../chunks/link-CCdisKkx.js";import{log as a}from"../shared/log-DJU3a264.js";var o=[{label:`Bold`,icon:n},{label:`Italic`,icon:r},{label:`Insert link`,icon:i}];function s(n){n.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Focus Toolbar</button>
      </div>
      <ui-toolbar aria-label="Notes formatting">
        ${o.map(e=>`
              <ui-toolbar-button>
                <button aria-label="${e.label}">
                  ${t(e.icon,{"aria-hidden":`true`}).outerHTML}
                </button>
              </ui-toolbar-button>
            `).join(``)}
      </ui-toolbar>
      <textarea aria-label="Notes" placeholder="Type, then press Alt+F10"></textarea>
    </div>
  `;let r=n.querySelector(`ui-toolbar`);return n.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>r.api.focus()),r.querySelectorAll(`button`).forEach((e,t)=>{e.addEventListener(`click`,()=>a(n,o[t].label))}),e(`alt+f10`,()=>r.api.focus(),{allowInInput:!0})}export{s as mount};