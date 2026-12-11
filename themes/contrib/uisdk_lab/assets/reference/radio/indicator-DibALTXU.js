import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}];function t(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Theme</ui-field-label>
      <ui-radio-group default-value="system">
        ${e.map(e=>`
              <label data-slot="label">
                <ui-radio value="${e.value}">
                  <ui-radio-indicator keep-mounted></ui-radio-indicator>
                </ui-radio>
                ${e.label}
              </label>
            `).join(``)}
      </ui-radio-group>
    </ui-field>
  `}export{t as mount};