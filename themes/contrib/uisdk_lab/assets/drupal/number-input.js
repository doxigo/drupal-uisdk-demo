import{a as t}from"./chunks/chunk-M6JXTHZX.js";import{T as i,W as n,_ as r,a as e}from"./chunks/chunk-V4LHUZ3D.js";function l(u){u.hasChildNodes()||(u.innerHTML=`
    <ui-field>
      <ui-number-input default-value="1" min="1">
        <ui-number-input-scrub-area pixels-per-step="4">
          <ui-field-label>Quantity</ui-field-label>
          <ui-number-input-scrub-area-cursor>
            ${e(n,{"aria-hidden":"true"}).outerHTML}
          </ui-number-input-scrub-area-cursor>
        </ui-number-input-scrub-area>
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Decrease">
              ${e(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-number-input-control>
            <input />
          </ui-number-input-control>
          <ui-number-input-increment>
            <button aria-label="Increase">
              ${e(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
    </ui-field>
  `),u.querySelector("ui-number-input").addEventListener("valuecommit",a=>{t(u,`Quantity ${a.detail.value??"empty"}`)})}export{l as mount};
