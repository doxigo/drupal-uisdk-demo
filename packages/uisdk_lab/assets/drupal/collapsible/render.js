import{a as l,l as t}from"../chunks/chunk-V4LHUZ3D.js";var i=[{label:"Out for delivery",time:"07:40"},{label:"Arrived at the local depot",time:"05:12"},{label:"Left the sorting center",time:"Wed 21:03"}];function s(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-collapsible data-variant="card">
      <h3>
        <ui-collapsible-trigger>
          <button type="button" aria-expanded="false">
            <span data-slot="stack">
              <span>Track parcel</span>
              <span data-slot="hint" data-show="open">3 updates</span>
              <span data-slot="hint" data-show="closed">Arrives Thursday</span>
            </span>
            ${l(t,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-collapsible-trigger>
      </h3>
      <ui-collapsible-panel as-child>
        <ol hidden>
          ${i.map(e=>`
                <li data-slot="row">
                  <span>${e.label}</span>
                  <span>${e.time}</span>
                </li>`).join("")}
        </ol>
      </ui-collapsible-panel>
    </ui-collapsible>
  `)}export{s as mount};
