import"../chunks/autocomplete-DGBXL9N3.js";var e=[{title:`Installation`,section:`Get Started`,href:`#installation`},{title:`Composition`,section:`Concepts`,href:`#composition`},{title:`Build Your Own`,section:`Concepts`,href:`#build-your-own`},{title:`Styling`,section:`Guides`,href:`#styling`},{title:`API Reference`,section:`Reference`,href:`#api-reference`},{title:`Accessibility`,section:`Reference`,href:`#accessibility`}];function t(t){t.innerHTML=`
    <ui-autocomplete>
      <div data-slot="stack">
        <ui-autocomplete-label>Jump to</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. Styling" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No sections found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${e.map(e=>`
                <ui-autocomplete-item value="${e.title}" label="${e.title}" as-child>
                  <a href="${e.href}">${e.title}<span data-slot="hint">${e.section}</span></a>
                </ui-autocomplete-item>
              `).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};