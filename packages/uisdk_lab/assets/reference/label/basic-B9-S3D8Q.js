import"../chunks/radio-CSl1XQ3O.js";import"../chunks/label-D4kKCzHy.js";var e=[{value:`standard`,label:`Standard`},{value:`express`,label:`Express`},{value:`overnight`,label:`Overnight`}];function t(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-label for="shipping-speed">Shipping speed</ui-label>
      <ui-radio-group id="shipping-speed" default-value="standard">
        ${e.map(e=>`
              <ui-label>
                <ui-radio value="${e.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                ${e.label}
              </ui-label>
            `).join(``)}
      </ui-radio-group>
    </div>
  `}export{t as mount};