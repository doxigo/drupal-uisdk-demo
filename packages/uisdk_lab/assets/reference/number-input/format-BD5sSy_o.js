import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";var r=[{label:`Price`,defaultValue:19.99,step:.01,format:{style:`currency`,currency:`USD`}},{label:`Discount`,defaultValue:.15,step:.01,format:{style:`percent`}},{label:`Weight`,defaultValue:2.5,step:.1,format:{style:`unit`,unit:`kilogram`}}];function i(i){i.innerHTML=`
    <div data-slot="stack">
      ${r.map(r=>`
            <ui-field>
              <ui-field-label>${r.label}</ui-field-label>
              <ui-number-input default-value="${r.defaultValue}" step="${r.step}" min="0">
                <ui-number-input-group>
                  <ui-number-input-decrement>
                    <button aria-label="Decrease">
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-number-input-decrement>
                  <ui-number-input-control>
                    <input />
                  </ui-number-input-control>
                  <ui-number-input-increment>
                    <button aria-label="Increase">
                      ${e(n,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-number-input-increment>
                </ui-number-input-group>
              </ui-number-input>
            </ui-field>`).join(``)}
    </div>
  `,i.querySelectorAll(`ui-number-input`).forEach((e,t)=>{e.format=r[t].format})}export{i as mount};