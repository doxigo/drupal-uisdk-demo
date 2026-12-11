import"../chunks/tooltip-DRWUaR2t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,t as n}from"../chunks/italic-8MmPqwag.js";import{t as r}from"../chunks/underline-fxfp5Qms.js";var i=[{icon:t,label:`Bold`},{icon:n,label:`Italic`},{icon:r,label:`Underline`}];function a(t){let n=`formatting-${crypto.randomUUID()}`;t.innerHTML=`
    <div data-slot="row" role="group" aria-label="Formatting">
      ${i.map(t=>`
            <ui-tooltip-trigger for="${n}" payload="${t.label}">
              <button aria-label="${t.label}">${e(t.icon,{"aria-hidden":`true`}).outerHTML}</button>
            </ui-tooltip-trigger>
          `).join(``)}
      <ui-tooltip id="${n}">
        <ui-tooltip-content></ui-tooltip-content>
      </ui-tooltip>
    </div>
  `;let r=t.querySelector(`ui-tooltip`),a=t.querySelector(`ui-tooltip-content`);r.addEventListener(`payloadchange`,e=>{a.textContent=e.detail.value??``})}export{a as mount};