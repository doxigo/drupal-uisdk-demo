import"../chunks/field-hx8J33oV.js";import"../chunks/radio-CSl1XQ3O.js";var e=[{value:`monthly`,label:`Monthly`,price:`$12 per month`},{value:`yearly`,label:`Yearly`,price:`$120 per year`}];function t(t){let n=crypto.randomUUID();t.innerHTML=`
    <ui-field-set>
      <fieldset>
        <legend id="${n}-legend">Billing period</legend>
        <ui-field-description id="${n}-description">Yearly billing gets you two months free.</ui-field-description>
        <ui-radio-group default-value="monthly" aria-labelledby="${n}-legend" aria-describedby="${n}-description">
          ${e.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                  <span data-slot="hint">(${e.price})</span>
                </label>
              `).join(``)}
        </ui-radio-group>
      </fieldset>
    </ui-field-set>
  `}export{t as mount};