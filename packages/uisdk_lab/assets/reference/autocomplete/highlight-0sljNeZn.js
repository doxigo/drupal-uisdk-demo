import"../chunks/autocomplete-DGBXL9N3.js";var e=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function t(t){t.innerHTML=`
    <ui-autocomplete>
      <div data-slot="stack">
        <ui-autocomplete-label>Favorite fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. berry" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${e.map(e=>`
                <ui-autocomplete-item value="${e}">
                  <ui-autocomplete-item-text>${e}</ui-autocomplete-item-text>
                </ui-autocomplete-item>
              `).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};