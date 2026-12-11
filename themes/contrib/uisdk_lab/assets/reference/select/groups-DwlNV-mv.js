import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{label:`Sans serif`,items:[{value:`inter`,label:`Inter`},{value:`geist`,label:`Geist`}]},{label:`Serif`,items:[{value:`source-serif`,label:`Source Serif`},{value:`lora`,label:`Lora`}]},{label:`Monospace`,items:[{value:`geist-mono`,label:`Geist Mono`},{value:`jetbrains-mono`,label:`JetBrains Mono`}]}];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Font</ui-field-label>
      <ui-select placeholder="Select a font">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map((n,r)=>`
                ${r>0?`<ui-select-separator></ui-select-separator>`:``}
                <ui-select-group>
                  <ui-select-group-label>${n.label}</ui-select-group-label>
                  ${n.items.map(n=>`
                        <ui-select-item value="${n.value}">
                          ${n.label}
                          <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join(``)}
                </ui-select-group>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{i as mount};