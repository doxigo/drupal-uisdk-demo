import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`instant`,label:`Instantly`,description:`An email right away.`},{value:`daily`,label:`Daily digest`,description:`One email each morning.`},{value:`weekly`,label:`Weekly digest`,description:`A summary every Monday.`}];function t(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Email notifications</ui-field-label>
      <ui-radio-group default-value="daily">
        ${e.map(e=>`
              <ui-field>
                <ui-radio value="${e.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                <div data-slot="stack">
                  <ui-field-label>${e.label}</ui-field-label>
                  <ui-field-description>${e.description}</ui-field-description>
                </div>
              </ui-field>
            `).join(``)}
      </ui-radio-group>
    </ui-field>
  `}export{t as mount};