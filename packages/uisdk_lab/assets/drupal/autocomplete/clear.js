import{a as e,l as a,wa as u}from"../chunks/chunk-V4LHUZ3D.js";var i=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function r(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-autocomplete default-value="Mango">
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <div data-slot="row">
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
          <ui-autocomplete-clear>
            <button aria-label="Clear">${e(u,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-autocomplete-clear>
          <ui-autocomplete-trigger>
            <button aria-label="Show fruits">${e(a,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-autocomplete-trigger>
        </div>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${i.map(o=>`<ui-autocomplete-item value="${o}">${o}</ui-autocomplete-item>`).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{r as mount};
