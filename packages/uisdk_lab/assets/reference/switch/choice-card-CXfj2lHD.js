import"../chunks/field-hx8J33oV.js";import"../chunks/switch-BUtzRxGL.js";var e=[{label:`Public profile`,description:`Anyone can see your name and photo.`,defaultChecked:!1},{label:`Show activity status`,description:`Teammates can see when you're online.`,defaultChecked:!0}];function t(t){t.innerHTML=`
    <div data-slot="stack">
      ${e.map(e=>`
            <ui-field data-variant="card">
              <div data-slot="stack">
                <ui-field-label>${e.label}</ui-field-label>
                <ui-field-description>${e.description}</ui-field-description>
              </div>
              <ui-switch${e.defaultChecked?` default-checked`:``}>
                <ui-switch-thumb></ui-switch-thumb>
              </ui-switch>
            </ui-field>
          `).join(``)}
    </div>
  `}export{t as mount};