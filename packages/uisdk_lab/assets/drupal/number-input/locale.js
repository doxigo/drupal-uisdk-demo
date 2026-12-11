import{T as n,_ as i,a as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[{label:"Preis",locale:"de-DE",defaultValue:1234.5,step:.01,format:{style:"currency",currency:"EUR"}},{label:"Budget",locale:"en-IN",defaultValue:1234567,step:1e3,format:{style:"currency",currency:"INR",maximumFractionDigits:0}}];function o(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      ${r.map(e=>`
            <ui-field>
              <ui-field-label>${e.label}</ui-field-label>
              <ui-number-input default-value="${e.defaultValue}" step="${e.step}" locale="${e.locale}" min="0">
                <ui-number-input-group>
                  <ui-number-input-decrement>
                    <button aria-label="Decrease">
                      ${u(n,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-number-input-decrement>
                  <ui-number-input-control>
                    <input />
                  </ui-number-input-control>
                  <ui-number-input-increment>
                    <button aria-label="Increase">
                      ${u(i,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-number-input-increment>
                </ui-number-input-group>
              </ui-number-input>
              <ui-field-description>Formatted for ${e.locale}.</ui-field-description>
            </ui-field>`).join("")}
    </div>
  `),t.querySelectorAll("ui-number-input").forEach((e,l)=>{e.format=r[l].format})}export{o as mount};
