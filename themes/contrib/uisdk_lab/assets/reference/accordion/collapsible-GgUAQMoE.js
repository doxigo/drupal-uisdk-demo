import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`overview`,label:`Overview`,content:`A summary of the project, its goals and its owners.`},{value:`timeline`,label:`Timeline`,content:`Kickoff in March, beta in June and launch in September.`},{value:`budget`,label:`Budget`,content:`Approved for two engineers and one designer for six months.`}];function r(r){r.innerHTML=`
    <ui-accordion collapsible="false" default-value="overview">
      ${n.map(n=>`
            <ui-accordion-item value="${n.value}">
              <ui-accordion-header>
                <h3>
                  <ui-accordion-trigger>
                    <button type="button" aria-expanded="${n.value===`overview`}">
                      ${n.label}
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-accordion-trigger>
                </h3>
              </ui-accordion-header>
              <ui-accordion-panel${n.value===`overview`?``:` hidden`}>
                ${n.content}
              </ui-accordion-panel>
            </ui-accordion-item>`).join(``)}
    </ui-accordion>
  `}export{r as mount};