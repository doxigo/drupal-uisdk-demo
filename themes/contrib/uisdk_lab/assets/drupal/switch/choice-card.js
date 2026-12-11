var t=[{label:"Public profile",description:"Anyone can see your name and photo.",defaultChecked:!1},{label:"Show activity status",description:"Teammates can see when you're online.",defaultChecked:!0}];function a(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      ${t.map(e=>`
            <ui-field data-variant="card">
              <div data-slot="stack">
                <ui-field-label>${e.label}</ui-field-label>
                <ui-field-description>${e.description}</ui-field-description>
              </div>
              <ui-switch${e.defaultChecked?" default-checked":""}>
                <ui-switch-thumb></ui-switch-thumb>
              </ui-switch>
            </ui-field>
          `).join("")}
    </div>
  `)}export{a as mount};
