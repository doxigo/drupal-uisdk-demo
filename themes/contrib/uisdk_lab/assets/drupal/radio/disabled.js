var a=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}],e=[{value:"hourly",label:"Hourly",disabled:!0},{value:"daily",label:"Daily",disabled:!1},{value:"weekly",label:"Weekly",disabled:!1}];function d(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Theme</ui-field-label>
        <ui-field-description>Set by your organization.</ui-field-description>
        <ui-radio-group default-value="light" disabled>
          ${a.map(i=>`
                <label data-slot="label">
                  <ui-radio value="${i.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${i.label}
                </label>
              `).join("")}
        </ui-radio-group>
      </ui-field>
      <ui-field>
        <ui-field-label>Backups</ui-field-label>
        <ui-field-description>Hourly backups need the Pro plan.</ui-field-description>
        <ui-radio-group default-value="daily">
          ${e.map(i=>`
                <label data-slot="label">
                  <ui-radio value="${i.value}"${i.disabled?" disabled":""}>
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${i.label}
                </label>
              `).join("")}
        </ui-radio-group>
      </ui-field>
    </div>
  `)}export{d as mount};
