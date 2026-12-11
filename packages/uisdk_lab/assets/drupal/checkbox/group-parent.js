import{T as o,a,k as l}from"../chunks/chunk-V4LHUZ3D.js";var t=[{value:"cheese",label:"Cheese"},{value:"mushrooms",label:"Mushrooms"},{value:"olives",label:"Olives"},{value:"peppers",label:"Peppers"}];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <h3 id="parent-toppings">Toppings</h3>
      <ui-checkbox-group
        aria-labelledby="parent-toppings"
        default-value="cheese,olives"
        all-values="${t.map(e=>e.value).join(",")}"
      >
        <label data-slot="label">
          <ui-checkbox parent>
            <ui-checkbox-indicator>
              ${a(l,{"aria-hidden":"true"}).outerHTML}
              ${a(o,{"aria-hidden":"true"}).outerHTML}
            </ui-checkbox-indicator>
          </ui-checkbox>
          Select all
        </label>
        <div data-slot="stack">
          ${t.map(e=>`
                <label data-slot="label">
                  <ui-checkbox value="${e.value}">
                    <ui-checkbox-indicator>
                      ${a(l,{"aria-hidden":"true"}).outerHTML}
                    </ui-checkbox-indicator>
                  </ui-checkbox>
                  ${e.label}
                </label>
              `).join("")}
        </div>
      </ui-checkbox-group>
    </div>
  `)}export{u as mount};
