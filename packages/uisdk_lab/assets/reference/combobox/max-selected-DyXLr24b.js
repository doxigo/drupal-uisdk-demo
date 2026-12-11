import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[`Bug`,`Feature`,`Documentation`,`Design`,`Performance`,`Security`,`Testing`];function r(r){r.innerHTML=`
    <ui-combobox multiple max-selected="3" default-value="Bug, Design">
      <div data-slot="stack">
        <ui-combobox-label>Labels (up to 3)</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-input>
            <input placeholder="Add labels…" />
          </ui-combobox-input>
        </ui-combobox-chips>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-list>
          ${n.map(n=>`
                <ui-combobox-item value="${n}" label="${n}">
                  ${n}
                  <span data-slot="hint" data-show="disabled">Limit reached</span>
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">×</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `,r.querySelector(`ui-combobox`)}export{r as mount};