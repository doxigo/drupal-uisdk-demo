var l=[{value:"instant",label:"Instantly",description:"An email right away."},{value:"daily",label:"Daily digest",description:"One email each morning."},{value:"weekly",label:"Weekly digest",description:"A summary every Monday."}];function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Email notifications</ui-field-label>
      <ui-radio-group default-value="daily">
        ${l.map(i=>`
              <ui-field>
                <ui-radio value="${i.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                <div data-slot="stack">
                  <ui-field-label>${i.label}</ui-field-label>
                  <ui-field-description>${i.description}</ui-field-description>
                </div>
              </ui-field>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `)}export{a as mount};
