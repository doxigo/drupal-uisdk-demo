var e=[{value:"hobby",label:"Hobby",description:"Free for personal projects."},{value:"pro",label:"Pro",description:"$20 per month for growing teams."},{value:"enterprise",label:"Enterprise",description:"Custom pricing and support."}];function o(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-field>
      <ui-field-label>Plan</ui-field-label>
      <ui-radio-group default-value="hobby">
        ${e.map(i=>`
              <label data-slot="card">
                <span data-slot="stack">
                  <span>${i.label}</span>
                  <span data-slot="hint">${i.description}</span>
                </span>
                <ui-radio value="${i.value}">
                  <ui-radio-indicator></ui-radio-indicator>
                </ui-radio>
              </label>
            `).join("")}
      </ui-radio-group>
    </ui-field>
  `)}export{o as mount};
