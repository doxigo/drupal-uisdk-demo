import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/circle-question-mark-DttvXdDy.js";var n=[{value:`top`,label:`Top`},{value:`right`,label:`Right`},{value:`bottom`,label:`Bottom`},{value:`left`,label:`Left`}];function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls" role="group" aria-label="Side">
        ${n.map(e=>`<button type="button" data-size="sm" value="${e.value}" aria-pressed="${e.value===`bottom`}">${e.label}</button>`).join(``)}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button aria-label="Help">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-popover-trigger>
        <ui-popover-content side="bottom" side-offset="10" arrow-padding="12">
          <ui-popover-arrow></ui-popover-arrow>
          <ui-popover-title>Keyboard shortcuts</ui-popover-title>
          <ui-popover-description>Press ? anywhere to see them all.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let i=r.querySelector(`[data-slot=controls]`),a=r.querySelector(`ui-popover-content`);i.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t){a.setAttribute(`side`,t.value);for(let e of i.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e===t))}}),r.querySelector(`ui-popover`).addEventListener(`openchange`,e=>{let{reason:t,event:n}=e.detail;n?.target instanceof Node&&i.contains(n.target)&&t!==`escape-key`&&e.preventDefault()})}export{r as mount};