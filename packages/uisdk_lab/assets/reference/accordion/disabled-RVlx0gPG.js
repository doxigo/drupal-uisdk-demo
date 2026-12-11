import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`access`,label:`Can I access my account history?`,content:`Yes. Every order and payment from the last five years is in your account.`},{value:`premium`,label:`Premium feature information`,content:`Premium includes priority support and early access to new features.`,disabled:!0},{value:`email`,label:`How do I update my email address?`,content:`Open Settings, then Account, and change it there. We'll send a confirmation link.`}];function r(r){r.innerHTML=`
    <ui-accordion>
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}"${n.disabled?` disabled`:``}>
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
              <ui-accordion-panel hidden>
                ${n.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};