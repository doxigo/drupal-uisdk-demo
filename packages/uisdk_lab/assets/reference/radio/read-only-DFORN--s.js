import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`team`,label:`Team`}];function t(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Your plan</ui-field-label>
      <ui-field-description>Ask an admin to change plans.</ui-field-description>
      <ui-radio-group default-value="pro" read-only>
        ${e.map(e=>`
              <label data-slot="label">
                <ui-radio value="${e.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                ${e.label}
              </label>
            `).join(``)}
      </ui-radio-group>
    </ui-field>
  `}export{t as mount};