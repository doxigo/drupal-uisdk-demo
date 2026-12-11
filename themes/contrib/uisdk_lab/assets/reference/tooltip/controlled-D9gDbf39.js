import"../chunks/tooltip-DRWUaR2t.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </ui-checkbox-indicator>
          </ui-checkbox>
          Open
        </label>
      </div>
      <ui-tooltip>
        <ui-tooltip-trigger><button>Export</button></ui-tooltip-trigger>
        <ui-tooltip-content>Download as CSV</ui-tooltip-content>
      </ui-tooltip>
    </div>
  `;let i=r.querySelector(`[data-slot="controls"]`),a=r.querySelector(`ui-checkbox`),o=r.querySelector(`ui-tooltip`);a.addEventListener(`checkedchange`,e=>{o.open=e.detail.value===!0}),o.addEventListener(`openchange`,e=>{let{value:t,reason:o,event:s}=e.detail;if(s?.target instanceof Node&&i.contains(s.target)&&o!==`escape-key`)return e.preventDefault();a.checked=t,n(r,`${t?`Opened`:`Closed`} (${o})`)})}export{r as mount};