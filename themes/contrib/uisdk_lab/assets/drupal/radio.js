var e=[{value:"standard",label:"Standard"},{value:"express",label:"Express"},{value:"overnight",label:"Overnight"}];function l(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-field>
      <ui-field-label>Shipping speed</ui-field-label>
      <ui-radio-group default-value="standard">
        ${e.map(i=>`
              <label data-slot="label">
                <ui-radio value="${i.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                ${i.label}
              </label>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `)}export{l as mount};
