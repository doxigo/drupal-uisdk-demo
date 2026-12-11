import{a as o,k as i,l as b}from"../chunks/chunk-V4LHUZ3D.js";var t=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}],u=e=>t.find(l=>l.value===e)?.label??e,n=[{label:"Billing country",attributes:'default-value="fr" disabled'},{label:"Shipping from",attributes:'default-value="fr" read-only'},{label:"Shipping to",attributes:""}];function c(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      ${n.map(l=>`
            <ui-combobox ${l.attributes}>
              <div data-slot="stack">
                <ui-combobox-label>${l.label}</ui-combobox-label>
                <div data-slot="row">
                  <ui-combobox-input>
                    <input placeholder="Search countries\u2026" />
                  </ui-combobox-input>
                  <ui-combobox-trigger>
                    <button aria-label="Show countries">${o(b,{"aria-hidden":"true"}).outerHTML}</button>
                  </ui-combobox-trigger>
                </div>
              </div>
              <ui-combobox-content hidden>
                <ui-combobox-empty>No countries found.</ui-combobox-empty>
                <ui-combobox-list>
                  ${t.map(a=>`
                        <ui-combobox-item value="${a.value}" label="${a.label}" ${a.value==="dk"?"disabled":""}>
                          ${a.label}
                          <ui-combobox-item-indicator>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                        </ui-combobox-item>
                      `).join("")}
                </ui-combobox-list>
              </ui-combobox-content>
            </ui-combobox>
          `).join("")}
    </div>
  `);for(let l of e.querySelectorAll("ui-combobox"))l.itemToLabel=u}export{c as mount};
