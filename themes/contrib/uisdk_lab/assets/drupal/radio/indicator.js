var i=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Theme</ui-field-label>
      <ui-radio-group default-value="system">
        ${i.map(l=>`
              <label data-slot="label">
                <ui-radio value="${l.value}">
                  <ui-radio-indicator keep-mounted></ui-radio-indicator>
                </ui-radio>
                ${l.label}
              </label>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `)}export{a as mount};
