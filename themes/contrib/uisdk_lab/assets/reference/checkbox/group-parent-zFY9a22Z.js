import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/minus-CVcr7ea5.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`cheese`,label:`Cheese`},{value:`mushrooms`,label:`Mushrooms`},{value:`olives`,label:`Olives`},{value:`peppers`,label:`Peppers`}];function i(i){i.innerHTML=`
    <div data-slot="stack">
      <h3 id="parent-toppings">Toppings</h3>
      <ui-checkbox-group
        aria-labelledby="parent-toppings"
        default-value="cheese,olives"
        all-values="${r.map(e=>e.value).join(`,`)}"
      >
        <label data-slot="label">
          <ui-checkbox parent>
            <ui-checkbox-indicator>
              ${e(t,{"aria-hidden":`true`}).outerHTML}
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </ui-checkbox-indicator>
          </ui-checkbox>
          Select all
        </label>
        <div data-slot="stack">
          ${r.map(n=>`
                <label data-slot="label">
                  <ui-checkbox value="${n.value}">
                    <ui-checkbox-indicator>
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </ui-checkbox-indicator>
                  </ui-checkbox>
                  ${n.label}
                </label>
              `).join(``)}
        </div>
      </ui-checkbox-group>
    </div>
  `}export{i as mount};