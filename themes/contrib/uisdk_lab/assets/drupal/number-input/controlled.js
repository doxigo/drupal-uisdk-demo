import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{T as a,_ as l,a as n}from"../chunks/chunk-V4LHUZ3D.js";function m(t){t.hasChildNodes()||(t.innerHTML=`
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
                ${n(a,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-decrement>
            <ui-number-input-control>
              <input />
            </ui-number-input-control>
            <ui-number-input-increment>
              <button aria-label="Increase">
                ${n(l,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-increment>
          </ui-number-input-group>
        </ui-number-input>
      </ui-field>
    </div>
  `);let u=t.querySelector("ui-number-input");u.addEventListener("valuechange",e=>{i(t,`Value ${e.detail.value??"empty"} (${e.detail.reason})`)}),u.addEventListener("valuecommit",e=>{i(t,`Committed ${e.detail.value??"empty"} (${e.detail.reason})`)}),t.querySelectorAll("[data-value]").forEach(e=>{e.addEventListener("click",()=>{u.value=e.dataset.value?Number(e.dataset.value):null})})}export{m as mount};
