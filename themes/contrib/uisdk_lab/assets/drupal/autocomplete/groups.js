var a=[{label:"Tree fruits",items:["Apple","Apricot","Cherry","Lemon","Peach","Pear"]},{label:"Berries",items:["Blackberry","Blueberry","Grape","Strawberry"]},{label:"Tropical",items:["Avocado","Banana","Mango","Pineapple"]}];function l(e){e.hasChildNodes()||(e.innerHTML=`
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
          ${a.map((t,u)=>`
                ${u>0?"<ui-autocomplete-separator></ui-autocomplete-separator>":""}
                <ui-autocomplete-group>
                  <ui-autocomplete-group-label>${t.label}</ui-autocomplete-group-label>
                  ${t.items.map(o=>`<ui-autocomplete-item value="${o}">${o}</ui-autocomplete-item>`).join("")}
                </ui-autocomplete-group>
              `).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{l as mount};
