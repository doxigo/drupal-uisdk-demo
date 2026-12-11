import{a,k as i}from"../chunks/chunk-V4LHUZ3D.js";var o=[{value:"cheese",label:"Cheese"},{value:"mushrooms",label:"Mushrooms"},{value:"olives",label:"Olives"},{value:"peppers",label:"Peppers"}];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <h3 id="basic-toppings">Toppings</h3>
      <ui-checkbox-group aria-labelledby="basic-toppings" default-value="cheese">
        ${o.map(l=>`
              <label data-slot="label">
                <ui-checkbox value="${l.value}">
                  <ui-checkbox-indicator>
                    ${a(i,{"aria-hidden":"true"}).outerHTML}
                  </ui-checkbox-indicator>
                </ui-checkbox>
                ${l.label}
              </label>
            `).join("")}
      </ui-checkbox-group>
    </div>
  `)}export{s as mount};
