import"../chunks/field-Kum7hauH.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`standard`,label:`Standard`},{value:`express`,label:`Express`},{value:`overnight`,label:`Overnight`}];function t(t){t.innerHTML=`
    <ui-field>
      <ui-field-label>Shipping speed</ui-field-label>
      <ui-radio-group default-value="standard">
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