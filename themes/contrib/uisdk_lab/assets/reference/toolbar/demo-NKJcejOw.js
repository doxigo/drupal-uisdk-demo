import"../chunks/toggle-B8e01pTE.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,t as n}from"../chunks/italic-8MmPqwag.js";import{t as r}from"../chunks/link-CCdisKkx.js";import{t as i}from"../chunks/underline-fxfp5Qms.js";import{log as a}from"../shared/log-DJU3a264.js";var o=[{label:`Bold`,icon:t},{label:`Italic`,icon:n},{label:`Underline`,icon:i}];function s(t){t.innerHTML=`
    <ui-toolbar aria-label="Formatting">
      ${o.map(t=>`
            <ui-toggle>
              <button aria-label="${t.label}">
                <ui-toggle-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-toggle-icon>
              </button>
            </ui-toggle>
          `).join(``)}
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-button>
        <button aria-label="Insert link">
          ${e(r,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `,t.querySelectorAll(`ui-toggle`).forEach((e,n)=>{let{label:r}=o[n];e.addEventListener(`pressedchange`,e=>a(t,`${r} ${e.detail.value?`on`:`off`}`))}),t.querySelector(`[aria-label="Insert link"]`).addEventListener(`click`,()=>a(t,`Insert link`))}export{s as mount};