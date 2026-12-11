var e=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry"];function i(t){t.hasChildNodes()||(t.innerHTML=`
    <div id="autocomplete-positioning-box" data-slot="card">
      <ui-autocomplete modal="pointer" container="#autocomplete-positioning-box">
        <div data-slot="stack">
          <ui-autocomplete-label>Fruit</ui-autocomplete-label>
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
        </div>
        <ui-autocomplete-content side="top" align="end" side-offset="10" align-offset="-4" collision-padding="8" anchor="#autocomplete-positioning-box" keep-mounted hidden>
          <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
          <ui-autocomplete-list>
            ${e.map(o=>`<ui-autocomplete-item value="${o}">${o}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `)}export{i as mount};
