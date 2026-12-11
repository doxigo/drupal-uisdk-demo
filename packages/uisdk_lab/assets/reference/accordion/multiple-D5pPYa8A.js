import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`notifications`,label:`Notification settings`,content:`Choose what we email you about, and how often.`},{value:`privacy`,label:`Privacy and security`,content:`Turn on two-factor authentication and review signed-in devices.`},{value:`billing`,label:`Billing and subscription`,content:`Update your payment method and download past invoices.`}];function r(r){r.innerHTML=`
    <ui-accordion multiple default-value="notifications">
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${n.value===`notifications`}">
                      ${n.label}
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${n.value===`notifications`?``:` hidden`}>
                ${n.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};