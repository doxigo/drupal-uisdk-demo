import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <label data-slot="label">
        <ui-checkbox>
          <ui-checkbox-indicator>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-checkbox-indicator>
        </ui-checkbox>
        Email me about product updates
      </label>
    </div>
  `;let i=r.querySelector(`ui-checkbox`);r.querySelector(`[data-slot=controls] button`).addEventListener(`click`,()=>i.api.toggle()),i.addEventListener(`checkedchange`,e=>{let{value:t,reason:i}=e.detail;n(r,`${t===`indeterminate`?`Mixed`:t?`Checked`:`Unchecked`} (${i})`)})}export{r as mount};