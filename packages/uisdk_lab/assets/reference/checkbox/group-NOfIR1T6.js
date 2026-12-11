import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/checkbox-CDxhCfLY.js";var n=[{value:`cheese`,label:`Cheese`},{value:`mushrooms`,label:`Mushrooms`},{value:`olives`,label:`Olives`},{value:`peppers`,label:`Peppers`}];function r(r){r.innerHTML=`
    <div data-slot="stack">
      <h3 id="basic-toppings">Toppings</h3>
      <ui-checkbox-group aria-labelledby="basic-toppings" default-value="cheese">
        ${n.map(n=>`
              <label data-slot="label">
                <ui-checkbox value="${n.value}">
                  <ui-checkbox-indicator>
                    ${e(t,{"aria-hidden":`true`}).outerHTML}
                  </ui-checkbox-indicator>
                </ui-checkbox>
                ${n.label}
              </label>
            `).join(``)}
      </ui-checkbox-group>
    </div>
  `}export{r as mount};