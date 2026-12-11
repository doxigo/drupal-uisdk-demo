var a=[{value:"monthly",label:"Monthly",price:"$12 per month"},{value:"yearly",label:"Yearly",price:"$120 per year"}];function d(l){let e=crypto.randomUUID();l.hasChildNodes()||(l.innerHTML=`
    <ui-field-set>
      <fieldset>
        <legend id="${e}-legend">Billing period</legend>
        <ui-field-description id="${e}-description">Yearly billing gets you two months free.</ui-field-description>
        <ui-radio-group default-value="monthly" aria-labelledby="${e}-legend" aria-describedby="${e}-description">
          ${a.map(i=>`
                <label data-slot="label">
                  <ui-radio value="${i.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${i.label}
                  <span data-slot="hint">(${i.price})</span>
                </label>
              `).join("")}
        </ui-radio-group>
      </fieldset>
    </ui-field-set>
  `)}export{d as mount};
