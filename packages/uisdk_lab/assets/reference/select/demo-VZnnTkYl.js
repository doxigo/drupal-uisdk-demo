import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`viewer`,label:`Viewer`},{value:`commenter`,label:`Commenter`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Role</ui-field-label>
      <ui-select placeholder="Select a role">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map(n=>`
                <ui-select-item value="${n.value}">
                  ${n.label}
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `}export{i as mount};