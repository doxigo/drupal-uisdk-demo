var a=[{label:"Tree fruits",fruits:["Apple","Apricot","Cherry","Lemon","Peach","Pear"]},{label:"Berries",fruits:["Blackberry","Blueberry","Grape","Strawberry"]},{label:"Tropical",fruits:["Avocado","Banana","Mango","Pineapple"]}];function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-autocomplete>
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="e.g. Peach" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${a.map((t,u)=>`
                ${u>0?"<ui-autocomplete-separator></ui-autocomplete-separator>":""}
                <ui-autocomplete-group>
                  <ui-autocomplete-group-label>${t.label}</ui-autocomplete-group-label>
                  ${t.fruits.map(o=>`<ui-autocomplete-item value="${o}">${o}</ui-autocomplete-item>`).join("")}
                </ui-autocomplete-group>
              `).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{l as mount};
