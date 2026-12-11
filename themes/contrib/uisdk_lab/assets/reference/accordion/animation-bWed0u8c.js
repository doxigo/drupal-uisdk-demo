import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`one`,label:`Why animate the height?`,content:`So the content below slides instead of jumping.`},{value:`two`,label:`Where does the height come from?`,content:`The panel measures itself and writes the result to a CSS variable while it animates.`},{value:`three`,label:`Does it animate on first paint?`,content:`No. Panels open on the server or on mount show at once.`}];function r(r){r.innerHTML=`
    <ui-accordion default-value="one">
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${n.value===`one`}">
                      ${n.label}
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${n.value===`one`?``:` hidden`}>
                ${n.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};