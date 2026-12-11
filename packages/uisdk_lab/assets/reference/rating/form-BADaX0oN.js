import"../chunks/field-hx8J33oV.js";import"../chunks/rating-CjFu16_A.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/star-Dp0RqaYR.js";import{log as n}from"../shared/log-DJU3a264.js";var r=e(t,{"aria-hidden":`true`}).outerHTML;function i(e){e.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Rate your stay</ui-field-label>
        <ui-rating name="stay" required>
          <template><ui-rating-item>${r}</ui-rating-item></template>
        </ui-rating>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Send Review</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `;let t=e.querySelector(`form`);t.addEventListener(`submit`,r=>{r.preventDefault(),n(e,`Submitted stay=${new FormData(t).get(`stay`)}`)})}export{i as mount};