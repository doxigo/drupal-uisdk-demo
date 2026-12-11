var l=[{value:"free",label:"Free"},{value:"pro",label:"Pro"},{value:"team",label:"Team"}];function a(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Your plan</ui-field-label>
      <ui-field-description>Ask an admin to change plans.</ui-field-description>
      <ui-radio-group default-value="pro" read-only>
        ${l.map(e=>`
              <label data-slot="label">
                <ui-radio value="${e.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
                ${e.label}
              </label>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `)}export{a as mount};
