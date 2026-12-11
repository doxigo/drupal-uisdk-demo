import{a,l as i}from"../chunks/chunk-V4LHUZ3D.js";var o=[{value:"access",label:"Can I access my account history?",content:"Yes. Every order and payment from the last five years is in your account."},{value:"premium",label:"Premium feature information",content:"Premium includes priority support and early access to new features.",disabled:!0},{value:"email",label:"How do I update my email address?",content:"Open Settings, then Account, and change it there. We'll send a confirmation link."}];function r(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-accordion>
      ${o.map(e=>`
            <ui-accordion-item value="${e.value}"${e.disabled?" disabled":""}>
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="false">
                      ${e.label}
                      ${a(i,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel hidden>
                ${e.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{r as mount};
