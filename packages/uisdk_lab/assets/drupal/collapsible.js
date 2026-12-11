import{a as n,l as i}from"./chunks/chunk-V4LHUZ3D.js";var t=[{name:"Linen shirt",price:"$48.00"},{name:"Canvas tote",price:"$18.00"},{name:"Wool socks",price:"$18.00"}];function l(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-collapsible data-variant="card">
      <ui-collapsible-trigger>
        <button type="button" aria-expanded="false">
          <span data-slot="stack">
            <span>Order #4189</span>
            <span data-slot="hint">3 items, $84.00</span>
          </span>
          ${n(i,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-collapsible-trigger>
      <ui-collapsible-panel hidden>
        ${t.map(e=>`
              <div data-slot="row">
                <span>${e.name}</span>
                <span>${e.price}</span>
              </div>`).join("")}
      </ui-collapsible-panel>
    </ui-collapsible>
  `)}export{l as mount};
