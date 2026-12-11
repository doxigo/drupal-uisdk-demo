var o=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function u(e){e.hasChildNodes()||(e.innerHTML=`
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
          ${o.map(t=>`
                <ui-autocomplete-item value="${t}">
                  <ui-autocomplete-item-text>${t}</ui-autocomplete-item-text>
                </ui-autocomplete-item>
              `).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{u as mount};
