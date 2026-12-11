import"../chunks/field-Kum7hauH.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/move-horizontal-C_mLFh8A.js";import{t as r}from"../chunks/plus-Dp79k_MV.js";import{log as i}from"../shared/log-DJU3a264.js";function a(a){a.innerHTML=`
    <ui-field>
      <ui-number-input default-value="1" min="1">
        <ui-number-input-scrub-area pixels-per-step="4">
          <ui-field-label>Quantity</ui-field-label>
          <ui-number-input-scrub-area-cursor>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </ui-number-input-scrub-area-cursor>
        </ui-number-input-scrub-area>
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
              ${e(r,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
    </ui-field>
  `,a.querySelector(`ui-number-input`).addEventListener(`valuecommit`,e=>{i(a,`Quantity ${e.detail.value??`empty`}`)})}export{a as mount};