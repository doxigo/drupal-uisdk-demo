import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`profile`,label:`Profile`,content:`Your name, photo and the email address people see.`},{value:`notifications`,label:`Notifications`,topics:[{value:`email`,label:`Email`,content:`A weekly digest, and mentions as they happen.`},{value:`push`,label:`Push`,content:`Direct messages and replies to your comments.`}]},{value:`billing`,label:`Billing`,topics:[{value:`payment`,label:`Payment methods`,content:`A Visa card ending in 4242, used for every renewal.`},{value:`invoices`,label:`Invoices`,content:`Download a PDF of any invoice from the last two years.`}]}],r=n=>`
  <ui-accordion multiple>
    ${n.map(n=>`
          <ui-accordion-item value="${n.value}">
            <ui-accordion-header>
              <h4>
                <ui-accordion-trigger>
                  <button type="button" aria-expanded="false">
                    ${n.label}
                    ${e(t,{"aria-hidden":`true`}).outerHTML}
                  </button>
                </ui-accordion-trigger>
              </h4>
            </ui-accordion-header>
            <ui-accordion-panel hidden>
              ${n.content}
            </ui-accordion-panel>
          </ui-accordion-item>`).join(``)}
  </ui-accordion>`;function i(i){i.innerHTML=`
    <ui-accordion default-value="notifications">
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
                ${n.topics?r(n.topics):`<div>${n.content}</div>`}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{i as mount};