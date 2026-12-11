import{a as e,k as t}from"../chunks/chunk-V4LHUZ3D.js";var b=["Bug","Feature","Documentation","Design","Performance","Security","Testing"];function m(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox multiple max-selected="3" default-value="Bug, Design">
      <div data-slot="stack">
        <ui-combobox-label>Labels (up to 3)</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-input>
            <input placeholder="Add labels\u2026" />
          </ui-combobox-input>
        </ui-combobox-chips>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-list>
          ${b.map(i=>`
                <ui-combobox-item value="${i}" label="${i}">
                  ${i}
                  <span data-slot="hint" data-show="disabled">Limit reached</span>
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">\xD7</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `);let c=o.querySelector("ui-combobox")}export{m as mount};
