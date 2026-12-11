import{a as n,l as a}from"../chunks/chunk-V4LHUZ3D.js";var t=[{value:"one",label:"Why animate the height?",content:"So the content below slides instead of jumping."},{value:"two",label:"Where does the height come from?",content:"The panel measures itself and writes the result to a CSS variable while it animates."},{value:"three",label:"Does it animate on first paint?",content:"No. Panels open on the server or on mount show at once."}];function r(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-accordion default-value="one">
      ${t.map(e=>`
            <ui-accordion-item value="${e.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${e.value==="one"}">
                      ${e.label}
                      ${n(a,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${e.value==="one"?"":" hidden"}>
                ${e.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{r as mount};
