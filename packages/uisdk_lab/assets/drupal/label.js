var e=[{value:"standard",label:"Standard"},{value:"express",label:"Express"},{value:"overnight",label:"Overnight"}];function l(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <ui-label for="shipping-speed">Shipping speed</ui-label>
      <ui-radio-group id="shipping-speed" default-value="standard">
        ${e.map(a=>`
              <ui-label>
                <ui-radio value="${a.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                ${a.label}
              </ui-label>
            `).join("")}
      </ui-radio-group>
    </div>
  `)}export{l as mount};
