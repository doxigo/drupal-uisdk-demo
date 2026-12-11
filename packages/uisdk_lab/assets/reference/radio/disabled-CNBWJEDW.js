import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`system`,label:`System`}],t=[{value:`hourly`,label:`Hourly`,disabled:!0},{value:`daily`,label:`Daily`,disabled:!1},{value:`weekly`,label:`Weekly`,disabled:!1}];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Theme</ui-field-label>
        <ui-field-description>Set by your organization.</ui-field-description>
        <ui-radio-group default-value="light" disabled>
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
      <ui-field>
        <ui-field-label>Backups</ui-field-label>
        <ui-field-description>Hourly backups need the Pro plan.</ui-field-description>
        <ui-radio-group default-value="daily">
          ${t.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}"${e.disabled?` disabled`:``}>
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                </label>
              `).join(``)}
        </ui-radio-group>
      </ui-field>
    </div>
  `}export{n as mount};