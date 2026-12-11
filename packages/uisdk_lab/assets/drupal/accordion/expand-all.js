import{a as i,l as r}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"week-1",label:"Week 1: Foundations",content:"Set up your editor, meet the command line and write your first script."},{value:"week-2",label:"Week 2: Data and types",content:"Strings, numbers, lists and objects, and how to tell them apart when a program runs."},{value:"week-3",label:"Week 3: Control flow",content:"Conditions, loops and functions. The project this week is a small text adventure."},{value:"week-4",label:"Week 4: Working with files",content:"Read and write files, parse CSV and JSON, and handle the errors that come with them."},{value:"week-5",label:"Week 5: Final project",content:"Build a tool you'll use yourself, then present it to the group in a five-minute demo."}];function u(t){t.hasChildNodes()||(t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button" data-action="expand">Expand all</button>
        <button type="button" data-action="collapse">Collapse all</button>
      </div>
      <div data-slot="scroll">
        <ui-accordion multiple>
          ${c.map(e=>`
                <ui-accordion-item value="${e.value}">
                  <ui-accordion-header>
                    <h3>
                      <ui-accordion-trigger>
                        <button type="button" aria-expanded="false">
                          ${e.label}
                          ${i(r,{"aria-hidden":"true"}).outerHTML}
                        </button>
                      </ui-accordion-trigger>
                    </h3>
                  </ui-accordion-header>
                  <ui-accordion-panel hidden>
                    ${e.content}
                  </ui-accordion-panel>
                </ui-accordion-item>`).join("")}
        </ui-accordion>
      </div>
    </div>
  `);let a=t.querySelector("ui-accordion");t.querySelector("[data-action=expand]").addEventListener("click",()=>a.api.openAll()),t.querySelector("[data-action=collapse]").addEventListener("click",()=>a.api.closeAll());let n=null;a.addEventListener("openchange",e=>{let{value:l,reason:o}=e.detail;l&&o==="trigger-press"?n=e.target:n===e.target&&(n=null)},{capture:!0}),a.addEventListener("openchangecomplete",e=>{let{value:l}=e.detail,o=e.target;!l||n!==o||(n=null,o.scrollIntoView({block:"nearest",behavior:"smooth"}))},{capture:!0})}export{u as mount};
