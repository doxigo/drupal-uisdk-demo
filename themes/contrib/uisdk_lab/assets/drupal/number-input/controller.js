import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{T as a,_ as r,a as i}from"../chunks/chunk-V4LHUZ3D.js";function m(t){t.hasChildNodes()||(t.innerHTML=`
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
                ${i(a,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-decrement>
            <ui-number-input-control>
              <input />
            </ui-number-input-control>
            <ui-number-input-increment>
              <button aria-label="Increase">
                ${i(r,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-increment>
          </ui-number-input-group>
        </ui-number-input>
      </ui-field>
    </div>
  `);let u=t.querySelector("ui-number-input");u.format={style:"unit",unit:"percent"},u.addEventListener("valuechange",n=>{o(t,`Zoom ${n.detail.value??"empty"}% (${n.detail.reason})`)});let e=u.api,l={out:()=>e.decrement({large:!0}),in:()=>e.increment({large:!0}),reset:()=>e.setValue(100),read:()=>o(t,`Zoom is ${e.getValue()}%`),focus:()=>e.focus()};t.querySelectorAll("[data-action]").forEach(n=>{n.addEventListener("click",()=>l[n.dataset.action]())})}export{m as mount};
