import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="out">Zoom Out</button>
        <button type="button" data-action="in">Zoom In</button>
        <button type="button" data-action="reset">Actual Size</button>
        <button type="button" data-action="read">Read</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-field>
        <ui-field-label>Zoom</ui-field-label>
        <ui-number-input default-value="100" min="10" max="400" step="10">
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
  `;let a=i.querySelector(`ui-number-input`);a.format={style:`unit`,unit:`percent`},a.addEventListener(`valuechange`,e=>{r(i,`Zoom ${e.detail.value??`empty`}% (${e.detail.reason})`)});let o=a.api,s={out:()=>o.decrement({large:!0}),in:()=>o.increment({large:!0}),reset:()=>o.setValue(100),read:()=>r(i,`Zoom is ${o.getValue()}%`),focus:()=>o.focus()};i.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>s[e.dataset.action]())})}export{i as mount};