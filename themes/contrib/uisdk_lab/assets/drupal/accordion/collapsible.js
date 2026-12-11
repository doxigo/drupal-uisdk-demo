import{a as o,l as i}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"overview",label:"Overview",content:"A summary of the project, its goals and its owners."},{value:"timeline",label:"Timeline",content:"Kickoff in March, beta in June and launch in September."},{value:"budget",label:"Budget",content:"Approved for two engineers and one designer for six months."}];function t(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-accordion collapsible="false" default-value="overview">
      ${a.map(e=>`
            <ui-accordion-item value="${e.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${e.value==="overview"}">
                      ${e.label}
                      ${o(i,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${e.value==="overview"?"":" hidden"}>
                ${e.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join("")}
    </ui-accordion>
  `)}export{t as mount};
