import"../chunks/tooltip-DRWUaR2t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/archive-Cj6wh9Oi.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
    <ui-tooltip>
      <ui-tooltip-trigger>
        <button aria-label="Archive">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
      </ui-tooltip-trigger>
      <ui-tooltip-content>Archive</ui-tooltip-content>
    </ui-tooltip>
  `;let i=r.querySelector(`ui-tooltip`);i.addEventListener(`openchange`,e=>n(r,e.detail.value?`Opening`:`Closing`)),i.addEventListener(`openchangecomplete`,e=>n(r,e.detail.value?`Open`:`Closed`))}export{r as mount};