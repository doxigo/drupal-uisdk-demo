import{a as i,l as a}from"../chunks/chunk-V4LHUZ3D.js";var t=[{value:"returns",label:"Returns",content:`
      <p>Return any unused item in its original packaging within 30 days.</p>
      <p id="return-label">To print a return label, open the order and choose Return. The label is free.</p>`},{value:"refunds",label:"Refunds",content:`
      <p>Refunds go back to the card you paid with.</p>
      <p id="refund-timeline">Timeline: we inspect the item within 2 days of receiving it, and your bank shows the refund 5 to 7 business days later.</p>`},{value:"exchanges",label:"Exchanges",content:`
      <p>Start a return, choose Exchange and pick the new size. Shipping both ways is free.</p>`}];function o(n){n.hasChildNodes()||(n.innerHTML=`
    <div>
      <nav data-slot="controls" aria-label="Jump to">
        <a href="#refund-timeline">Jump to the refund timeline</a>
        <a href="#return-label">Print a return label</a>
      </nav>
      <ui-accordion hidden-until-found>
        ${t.map(e=>`
              <ui-accordion-item value="${e.value}">
                <ui-accordion-header>
                  <h3>
                    <ui-accordion-trigger>
                      <button type="button" aria-expanded="false">
                        ${e.label}
                        ${i(a,{"aria-hidden":"true"}).outerHTML}
                      </button>
                    </ui-accordion-trigger>
                  </h3>
                </ui-accordion-header>
                <ui-accordion-panel hidden="until-found">
                  <div data-slot="stack">${e.content}</div>
                </ui-accordion-panel>
              </ui-accordion-item>`).join("")}
      </ui-accordion>
    </div>
  `)}export{o as mount};
