import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`urgent`,label:`Urgent`},{value:`high`,label:`High`},{value:`medium`,label:`Medium`},{value:`low`,label:`Low`},{value:`none`,label:`No priority`}];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox default-checked>
            <ui-checkbox-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Align item with trigger
        </label>
      </div>
      <ui-field>
        <ui-field-label>Priority</ui-field-label>
        <ui-select default-value="medium">
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content align-item-with-trigger>
            ${r.map(n=>`
                  <ui-select-item value="${n.value}">
                    ${n.label}
                    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
      </ui-field>
    </div>
  `;let a=i.querySelector(`ui-select-content`);i.querySelector(`ui-checkbox`).addEventListener(`checkedchange`,e=>{a.toggleAttribute(`align-item-with-trigger`,e.detail.value===!0)})}export{i as mount};