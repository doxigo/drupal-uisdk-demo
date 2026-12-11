import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{a as l,n as t}from"../chunks/chunk-V4LHUZ3D.js";var i=[{value:"checkout",label:"POST /checkout",start:0,duration:920,children:[{value:"auth",label:"auth.verify",start:12,duration:64},{value:"cart",label:"cart.load",start:80,duration:310,children:[{value:"cart-db",label:"db.query carts",start:96,duration:140},{value:"prices",label:"pricing.quote",start:240,duration:136}]},{value:"payment",label:"payments.charge",start:400,duration:470,children:[{value:"fraud",label:"fraud.score",start:410,duration:120},{value:"gateway",label:"gateway.capture",start:540,duration:310}]},{value:"email",label:"email.enqueue",start:880,duration:30}]}];function u(e){return e.map(a=>`
        <ui-waterfall-row value="${a.value}">
          <ui-waterfall-row-header>
            ${a.children?`<ui-waterfall-indicator>${l(t,{"aria-hidden":"true"}).outerHTML}</ui-waterfall-indicator>`:""}
            ${a.label}
          </ui-waterfall-row-header>
          <ui-waterfall-bar></ui-waterfall-bar>
        </ui-waterfall-row>
        ${u(a.children??[])}`).join("")}function f(e){e.hasChildNodes()||(e.innerHTML=`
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
        ${u(i)}
      </ui-waterfall>
    </div>
  `);let a=e.querySelector("ui-waterfall"),[n,o]=e.querySelectorAll("button");a.format={style:"unit",unit:"millisecond",unitDisplay:"narrow"},a.items=i,n.addEventListener("click",()=>a.api.expandAll()),o.addEventListener("click",()=>a.api.collapseAll()),a.addEventListener("valuechange",d=>r(e,`Selected ${d.detail.value}`))}export{f as mount};
