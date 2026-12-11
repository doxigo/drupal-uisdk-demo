import"../chunks/collapsible-871BqEzA.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{label:`Out for delivery`,time:`07:40`},{label:`Arrived at the local depot`,time:`05:12`},{label:`Left the sorting center`,time:`Wed 21:03`}];function r(r){r.innerHTML=`
    <ui-collapsible data-variant="card">
      <h3>
        <ui-collapsible-trigger>
          <button type="button" aria-expanded="false">
            <span data-slot="stack">
              <span>Track parcel</span>
              <span data-slot="hint" data-show="open">3 updates</span>
              <span data-slot="hint" data-show="closed">Arrives Thursday</span>
            </span>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-collapsible-trigger>
      </h3>
      <ui-collapsible-panel as-child>
        <ol hidden>
          ${n.map(e=>`
                <li data-slot="row">
                  <span>${e.label}</span>
                  <span>${e.time}</span>
                </li>`).join(``)}
        </ol>
      </ui-collapsible-panel>
    </ui-collapsible>
  `}export{r as mount};