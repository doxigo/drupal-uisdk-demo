import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`shipping`,label:`What are your shipping options?`,content:[`We offer standard (5 to 7 days), express (2 to 3 days) and overnight shipping.`,`Every order ships with tracking, and orders over $50 ship free.`]},{value:`returns`,label:`What is your return policy?`,content:[`Return any unused item in its original packaging within 30 days. Refunds arrive within 5 to 7 business days.`]},{value:`support`,label:`How can I reach support?`,content:[`Write to us by email or chat, or call us. We answer within 24 hours on business days.`]}];function r(r){r.innerHTML=`
    <ui-accordion default-value="shipping">
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${n.value===`shipping`}">
                      ${n.label}
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${n.value===`shipping`?``:` hidden`}>
                ${n.content.map(e=>`<p>${e}</p>`).join(``)}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};