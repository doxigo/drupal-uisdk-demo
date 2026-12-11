import"../chunks/rating-CjFu16_A.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/star-Dp0RqaYR.js";import{log as n}from"../shared/log-DJU3a264.js";var r=e(t,{"aria-hidden":`true`}).outerHTML;function i(e){e.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Clear Rating</button>
      </div>
      <ui-rating aria-label="Rating" default-value="4">
        <template><ui-rating-item>${r}</ui-rating-item></template>
      </ui-rating>
    </div>
  `;let t=e.querySelector(`ui-rating`);t.addEventListener(`valuechange`,t=>{let{value:r,reason:i}=t.detail;n(e,`value: ${r} (${i})`)}),e.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>t.api.setValue(null))}export{i as mount};