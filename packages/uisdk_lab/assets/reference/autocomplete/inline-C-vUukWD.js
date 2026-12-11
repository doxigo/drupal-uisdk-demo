import"../chunks/autocomplete-DGBXL9N3.js";var e=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function t(t){t.innerHTML=`
    <ui-autocomplete inline-complete>
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="Type “bl”" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${e.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};