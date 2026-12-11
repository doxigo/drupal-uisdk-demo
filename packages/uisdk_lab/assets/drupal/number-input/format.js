import{T as n,_ as i,a as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[{label:"Price",defaultValue:19.99,step:.01,format:{style:"currency",currency:"USD"}},{label:"Discount",defaultValue:.15,step:.01,format:{style:"percent"}},{label:"Weight",defaultValue:2.5,step:.1,format:{style:"unit",unit:"kilogram"}}];function m(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      ${r.map(e=>`
            <ui-field>
              <ui-field-label>${e.label}</ui-field-label>
              <ui-number-input default-value="${e.defaultValue}" step="${e.step}" min="0">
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
            </ui-field>`).join("")}
    </div>
  `),t.querySelectorAll("ui-number-input").forEach((e,l)=>{e.format=r[l].format})}export{m as mount};
