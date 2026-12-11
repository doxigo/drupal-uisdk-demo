import{a as n,l as a}from"./chunks/chunk-V4LHUZ3D.js";var r=[{value:"shipping",label:"What are your shipping options?",content:["We offer standard (5 to 7 days), express (2 to 3 days) and overnight shipping.","Every order ships with tracking, and orders over $50 ship free."]},{value:"returns",label:"What is your return policy?",content:["Return any unused item in its original packaging within 30 days. Refunds arrive within 5 to 7 business days."]},{value:"support",label:"How can I reach support?",content:["Write to us by email or chat, or call us. We answer within 24 hours on business days."]}];function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-accordion default-value="shipping">
      ${r.map(i=>`
            <ui-accordion-item value="${i.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${i.value==="shipping"}">
                      ${i.label}
                      ${n(a,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${i.value==="shipping"?"":" hidden"}>
                ${i.content.map(o=>`<p>${o}</p>`).join("")}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{u as mount};
