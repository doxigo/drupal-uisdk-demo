import{a as n,l as a}from"../chunks/chunk-V4LHUZ3D.js";var o=[{value:"profile",label:"Profile",content:"Your name, photo and the email address people see."},{value:"notifications",label:"Notifications",topics:[{value:"email",label:"Email",content:"A weekly digest, and mentions as they happen."},{value:"push",label:"Push",content:"Direct messages and replies to your comments."}]},{value:"billing",label:"Billing",topics:[{value:"payment",label:"Payment methods",content:"A Visa card ending in 4242, used for every renewal."},{value:"invoices",label:"Invoices",content:"Download a PDF of any invoice from the last two years."}]}],t=i=>`
  <ui-accordion multiple>
    ${i.map(e=>`
          <ui-accordion-item value="${e.value}">
            <ui-accordion-header>
              <h4>
                <ui-accordion-trigger>
                  <button type="button" aria-expanded="false">
                    ${e.label}
                    ${n(a,{"aria-hidden":"true"}).outerHTML}
                  </button>
                </ui-accordion-trigger>
              </h4>
            </ui-accordion-header>
            <ui-accordion-panel hidden>
              ${e.content}
            </ui-accordion-panel>
          </ui-accordion-item>`).join("")}
  </ui-accordion>`;function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-accordion default-value="notifications">
      ${o.map(e=>`
            <ui-accordion-item value="${e.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${e.value==="notifications"}">
                      ${e.label}
                      ${n(a,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${e.value==="notifications"?"":" hidden"}>
                ${e.topics?t(e.topics):`<div>${e.content}</div>`}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{r as mount};
