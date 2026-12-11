import"../chunks/accordion-UQ2_Yakc.js";var e=[{value:`install`,label:`Install the package`,content:`Add it with your package manager. It has no dependencies.`},{value:`import`,label:`Import the parts`,content:`Import the accordion parts you need from the package.`},{value:`style`,label:`Style it`,content:`Every part renders its state as data attributes you can style.`}];function t(t){t.innerHTML=`
    <ui-accordion multiple default-value="install">
      ${e.map((e,t)=>`
            <ui-accordion-item value="${e.value}">
              <ui-accordion-header>
                <h4>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${e.value===`install`}">
                      <span data-slot="hint" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
                      <span>${e.label}</span>
                      <span data-slot="hint" aria-hidden="true" data-show="closed">Show</span>
                      <span data-slot="hint" aria-hidden="true" data-show="open">Hide</span>
                    </button>
                  </ui-accordion-trigger>
                </h4>
              </ui-accordion-header>
              <ui-accordion-panel${e.value===`install`?``:` hidden`}>
                ${e.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{t as mount};