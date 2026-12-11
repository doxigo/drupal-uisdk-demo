import{a as o,l as e}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"notifications",label:"Notification settings",content:"Choose what we email you about, and how often."},{value:"privacy",label:"Privacy and security",content:"Turn on two-factor authentication and review signed-in devices."},{value:"billing",label:"Billing and subscription",content:"Update your payment method and download past invoices."}];function c(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-accordion multiple default-value="notifications">
      ${a.map(i=>`
            <ui-accordion-item value="${i.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${i.value==="notifications"}">
                      ${i.label}
                      ${o(e,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${i.value==="notifications"?"":" hidden"}>
                ${i.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{c as mount};
