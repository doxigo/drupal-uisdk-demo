import"../chunks/autocomplete-DGBXL9N3.js";var e=[{label:`Tree fruits`,items:[`Apple`,`Apricot`,`Cherry`,`Lemon`,`Peach`,`Pear`]},{label:`Berries`,items:[`Blackberry`,`Blueberry`,`Grape`,`Strawberry`]},{label:`Tropical`,items:[`Avocado`,`Banana`,`Mango`,`Pineapple`]}];function t(t){t.innerHTML=`
    <ui-autocomplete>
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. Pear" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${e.map((e,t)=>`
                ${t>0?`<ui-autocomplete-separator></ui-autocomplete-separator>`:``}
                <ui-autocomplete-group>
                  <ui-autocomplete-group-label>${e.label}</ui-autocomplete-group-label>
                  ${e.items.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
                </ui-autocomplete-group>
              `).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};