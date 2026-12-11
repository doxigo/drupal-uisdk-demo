import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`fruit`,label:`Which fruit do you stock?`,content:`Apples, pears, mangoes and, in summer, pineapple.`},{value:`organic`,label:`Is it organic?`,content:`Everything we stock is certified organic.`},{value:`delivery`,label:`When do you deliver?`,content:`Every weekday morning before 10.`}];function r(r){r.innerHTML=`
    <ui-accordion hidden-until-found>
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="false">
                      ${n.label}
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel hidden="until-found">
                ${n.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};