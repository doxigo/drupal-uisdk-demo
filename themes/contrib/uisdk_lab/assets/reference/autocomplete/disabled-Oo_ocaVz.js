import"../chunks/autocomplete-DGBXL9N3.js";var e=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function t(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-autocomplete disabled default-value="Banana">
        <div data-slot="stack">
          <ui-autocomplete-label>Disabled</ui-autocomplete-label>
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
        </div>
      </ui-autocomplete>
      <ui-autocomplete read-only default-value="Cherry">
        <div data-slot="stack">
          <ui-autocomplete-label>Read-only</ui-autocomplete-label>
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
        </div>
      </ui-autocomplete>
      <ui-autocomplete>
        <div data-slot="stack">
          <ui-autocomplete-label>Some suggestions disabled</ui-autocomplete-label>
          <ui-autocomplete-input>
            <input placeholder="Type “b”" />
          </ui-autocomplete-input>
        </div>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-list>
            ${e.map((e,t)=>`<ui-autocomplete-item value="${e}" ${t%3==0?`disabled`:``}>${e}</ui-autocomplete-item>`).join(``)}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `}export{t as mount};