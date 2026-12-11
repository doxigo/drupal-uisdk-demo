import{a,k as t,l as u}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"ca",label:"Canada"},{value:"dk",label:"Denmark"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"jp",label:"Japan"},{value:"es",label:"Spain"}],d=[{label:"Billing country",disabled:!0},{label:"Shipping from",readOnly:!0},{label:"Shipping to"}];function c(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      ${d.map(e=>`
            <ui-field>
              <ui-field-label>${e.label}</ui-field-label>
              <ui-select
                ${e.disabled||e.readOnly?'default-value="fr"':""}
                placeholder="Select a country"
                ${e.disabled?"disabled":""}
                ${e.readOnly?"read-only":""}
              >
                <ui-select-trigger>
                  <button>
                    <ui-select-value></ui-select-value>
                    ${a(u,{"aria-hidden":"true"}).outerHTML}
                  </button>
                </ui-select-trigger>
                <ui-select-content>
                  ${n.map(l=>`
                        <ui-select-item value="${l.value}"${l.value==="dk"?" disabled":""}>
                          ${l.label}
                          <ui-select-item-indicator>${a(t,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join("")}
                </ui-select-content>
              </ui-select>
            </ui-field>
          `).join("")}
    </div>
  `)}export{c as mount};
