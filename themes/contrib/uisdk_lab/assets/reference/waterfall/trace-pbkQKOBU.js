import"../chunks/waterfall-CJF_WHch.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`checkout`,label:`POST /checkout`,start:0,duration:920,children:[{value:`auth`,label:`auth.verify`,start:12,duration:64},{value:`cart`,label:`cart.load`,start:80,duration:310,children:[{value:`cart-db`,label:`db.query carts`,start:96,duration:140},{value:`prices`,label:`pricing.quote`,start:240,duration:136}]},{value:`payment`,label:`payments.charge`,start:400,duration:470,children:[{value:`fraud`,label:`fraud.score`,start:410,duration:120},{value:`gateway`,label:`gateway.capture`,start:540,duration:310}]},{value:`email`,label:`email.enqueue`,start:880,duration:30}]}];function i(n){return n.map(n=>`
        <ui-waterfall-row value="${n.value}">
          <ui-waterfall-row-header>
            ${n.children?`<ui-waterfall-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-waterfall-indicator>`:``}
            ${n.label}
          </ui-waterfall-row-header>
          <ui-waterfall-bar></ui-waterfall-bar>
        </ui-waterfall-row>
        ${i(n.children??[])}`).join(``)}function a(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Expand All</button>
        <button type="button">Collapse All</button>
      </div>
      <ui-waterfall aria-label="Checkout trace" default-expanded="checkout">
        <ui-waterfall-header-row>
          <ui-waterfall-column-header>Span</ui-waterfall-column-header>
          <ui-waterfall-column-header aria-label="Timeline">
            <ui-waterfall-axis></ui-waterfall-axis>
          </ui-waterfall-column-header>
        </ui-waterfall-header-row>
        ${i(r)}
      </ui-waterfall>
    </div>
  `;let t=e.querySelector(`ui-waterfall`),[a,o]=e.querySelectorAll(`button`);t.format={style:`unit`,unit:`millisecond`,unitDisplay:`narrow`},t.items=r,a.addEventListener(`click`,()=>t.api.expandAll()),o.addEventListener(`click`,()=>t.api.collapseAll()),t.addEventListener(`valuechange`,t=>n(e,`Selected ${t.detail.value}`))}export{a as mount};