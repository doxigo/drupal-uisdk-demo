import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`hobby`,label:`Hobby`,description:`Free for personal projects.`},{value:`pro`,label:`Pro`,description:`$20 per month for growing teams.`},{value:`enterprise`,label:`Enterprise`,description:`Custom pricing and support.`}];function t(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Plan</ui-field-label>
      <ui-radio-group default-value="hobby">
        ${e.map(e=>`
              <label data-slot="card">
                <span data-slot="stack">
                  <span>${e.label}</span>
                  <span data-slot="hint">${e.description}</span>
                </span>
                <ui-radio value="${e.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
              </label>
            `).join(``)}
      </ui-radio-group>
    </ui-field>
  `}export{t as mount};