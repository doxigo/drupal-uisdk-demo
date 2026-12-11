var o=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-autocomplete auto-highlight loop="false">
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="Type, then Enter" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${o.map(t=>`<ui-autocomplete-item value="${t}">${t}</ui-autocomplete-item>`).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{u as mount};
