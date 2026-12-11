import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-value="4">Reset to 4</button>
        <button type="button" data-value="">Clear</button>
      </div>
      <ui-field>
        <ui-field-label>Servings</ui-field-label>
        <ui-number-input default-value="4" min="1" max="12">
          <ui-number-input-group>
            <ui-number-input-decrement>
              <button aria-label="Decrease">
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-number-input-decrement>
            <ui-number-input-control>
              <input />
            </ui-number-input-control>
            <ui-number-input-increment>
              <button aria-label="Increase">
                ${e(n,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-number-input-increment>
          </ui-number-input-group>
        </ui-number-input>
      </ui-field>
    </div>
  `;let a=i.querySelector(`ui-number-input`);a.addEventListener(`valuechange`,e=>{r(i,`Value ${e.detail.value??`empty`} (${e.detail.reason})`)}),a.addEventListener(`valuecommit`,e=>{r(i,`Committed ${e.detail.value??`empty`} (${e.detail.reason})`)}),i.querySelectorAll(`[data-value]`).forEach(e=>{e.addEventListener(`click`,()=>{a.value=e.dataset.value?Number(e.dataset.value):null})})}export{i as mount};