import"../chunks/collapsible-871BqEzA.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{name:`Linen shirt`,price:`$48.00`},{name:`Canvas tote`,price:`$18.00`},{name:`Wool socks`,price:`$18.00`}];function r(r){r.innerHTML=`
    <ui-collapsible data-variant="card">
      <ui-collapsible-trigger>
        <button type="button" aria-expanded="false">
          <span data-slot="stack">
            <span>Order #4189</span>
            <span data-slot="hint">3 items, $84.00</span>
          </span>
          ${e(t,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-collapsible-trigger>
      <ui-collapsible-panel hidden>
        ${n.map(e=>`
              <div data-slot="row">
                <span>${e.name}</span>
                <span>${e.price}</span>
              </div>`).join(``)}
      </ui-collapsible-panel>
    </ui-collapsible>
  `}export{r as mount};