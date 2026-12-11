import"../chunks/tooltip-DRWUaR2t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/copy-B2HtL21e.js";var r=`npm install @ui-sdk/web`;function i(i){i.innerHTML=`
    <div data-slot="row">
      <code>${r}</code>
      <ui-tooltip close-on-press="false">
        <ui-tooltip-trigger><button></button></ui-tooltip-trigger>
        <ui-tooltip-content></ui-tooltip-content>
      </ui-tooltip>
    </div>
  `;let a=i.querySelector(`ui-tooltip`),o=i.querySelector(`button`),s=i.querySelector(`ui-tooltip-content`),c=r=>{let i=r?`Copied`:`Copy`;o.setAttribute(`aria-label`,i),o.replaceChildren(e(r?t:n,{"aria-hidden":`true`})),s.textContent=i};c(!1),o.addEventListener(`click`,()=>{navigator.clipboard?.writeText(r).catch(()=>{}),c(!0)}),a.addEventListener(`openchangecomplete`,e=>{e.detail.value||c(!1)})}export{i as mount};