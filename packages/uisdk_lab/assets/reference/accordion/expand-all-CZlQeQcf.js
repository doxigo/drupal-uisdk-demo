import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`week-1`,label:`Week 1: Foundations`,content:`Set up your editor, meet the command line and write your first script.`},{value:`week-2`,label:`Week 2: Data and types`,content:`Strings, numbers, lists and objects, and how to tell them apart when a program runs.`},{value:`week-3`,label:`Week 3: Control flow`,content:`Conditions, loops and functions. The project this week is a small text adventure.`},{value:`week-4`,label:`Week 4: Working with files`,content:`Read and write files, parse CSV and JSON, and handle the errors that come with them.`},{value:`week-5`,label:`Week 5: Final project`,content:`Build a tool you'll use yourself, then present it to the group in a five-minute demo.`}];function r(r){r.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button" data-action="expand">Expand all</button>
        <button type="button" data-action="collapse">Collapse all</button>
      </div>
      <div data-slot="scroll">
        <ui-accordion multiple>
          ${n.map(n=>`
                <ui-accordion-item value="${n.value}">
                  <ui-accordion-header>
                    <h3>
                      <ui-accordion-trigger>
                        <button type="button" aria-expanded="false">
                          ${n.label}
                          ${e(t,{"aria-hidden":`true`}).outerHTML}
                        </button>
                      </ui-accordion-trigger>
                    </h3>
                  </ui-accordion-header>
                  <ui-accordion-panel hidden>
                    ${n.content}
                  </ui-accordion-panel>
                </ui-accordion-item>`).join(``)}
        </ui-accordion>
      </div>
    </div>
  `;let i=r.querySelector(`ui-accordion`);r.querySelector(`[data-action=expand]`).addEventListener(`click`,()=>i.api.openAll()),r.querySelector(`[data-action=collapse]`).addEventListener(`click`,()=>i.api.closeAll());let a=null;i.addEventListener(`openchange`,e=>{let{value:t,reason:n}=e.detail;t&&n===`trigger-press`?a=e.target:a===e.target&&(a=null)},{capture:!0}),i.addEventListener(`openchangecomplete`,e=>{let{value:t}=e.detail,n=e.target;t&&a===n&&(a=null,n.scrollIntoView({block:`nearest`,behavior:`smooth`}))},{capture:!0})}export{r as mount};