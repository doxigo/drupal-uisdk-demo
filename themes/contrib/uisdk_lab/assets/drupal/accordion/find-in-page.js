import{a as i,l as o}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"fruit",label:"Which fruit do you stock?",content:"Apples, pears, mangoes and, in summer, pineapple."},{value:"organic",label:"Is it organic?",content:"Everything we stock is certified organic."},{value:"delivery",label:"When do you deliver?",content:"Every weekday morning before 10."}];function t(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-accordion hidden-until-found>
      ${a.map(e=>`
            <ui-accordion-item value="${e.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="false">
                      ${e.label}
                      ${i(o,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel hidden="until-found">
                ${e.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{t as mount};
