var n=[{value:"install",label:"Install the package",content:"Add it with your package manager. It has no dependencies."},{value:"import",label:"Import the parts",content:"Import the accordion parts you need from the package."},{value:"style",label:"Style it",content:"Every part renders its state as data attributes you can style."}];function i(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-accordion multiple default-value="install">
      ${n.map((a,e)=>`
            <ui-accordion-item value="${a.value}">
              <ui-accordion-header>
                <h4>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${a.value==="install"}">
                      <span data-slot="hint" aria-hidden="true">${String(e+1).padStart(2,"0")}</span>
                      <span>${a.label}</span>
                      <span data-slot="hint" aria-hidden="true" data-show="closed">Show</span>
                      <span data-slot="hint" aria-hidden="true" data-show="open">Hide</span>
                    </button>
                  </ui-accordion-trigger>
                </h4>
              </ui-accordion-header>
              <ui-accordion-panel${a.value==="install"?"":" hidden"}>
                ${a.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{i as mount};
