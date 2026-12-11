import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`team`,label:`Team`}],i=[{value:`enterprise`,label:`Enterprise`},{value:`education`,label:`Education`,disabled:!0}],a=[...r,{type:`separator`},{type:`group`,label:`Contact sales`,items:i}],o=n=>`
  <ui-select-item value="${n.value}"${n.disabled?` disabled`:``}>
    ${n.label}
    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
  </ui-select-item>
`;function s(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Plan</ui-field-label>
      <ui-select default-value="pro">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${r.map(o).join(``)}
          <ui-select-separator></ui-select-separator>
          <ui-select-group>
            <ui-select-group-label>Contact sales</ui-select-group-label>
            ${i.map(o).join(``)}
          </ui-select-group>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `,t.querySelector(`ui-select`).items=a}export{s as mount};