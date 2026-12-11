var o=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function u(e){e.hasChildNodes()||(e.innerHTML=`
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
            <input placeholder="Type \u201Cb\u201D" />
          </ui-autocomplete-input>
        </div>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-list>
            ${o.map((t,a)=>`<ui-autocomplete-item value="${t}" ${a%3===0?"disabled":""}>${t}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `)}export{u as mount};
