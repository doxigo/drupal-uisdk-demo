import"../chunks/rating-CjFu16_A.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/star-Dp0RqaYR.js";var n=e(t,{"aria-hidden":`true`}).outerHTML;function r(e){e.innerHTML=`
    <ui-rating value="4.2" read-only>
      <template><ui-rating-item>${n}</ui-rating-item></template>
    </ui-rating>
  `;let t=e.querySelector(`ui-rating`);t.getValueLabel=(e,t)=>`Rated ${e} out of ${t}`}export{r as mount};