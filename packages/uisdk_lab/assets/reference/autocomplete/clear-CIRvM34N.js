import"../chunks/autocomplete-DGBXL9N3.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{t as n}from"../chunks/x-B0bUUmIE.js";var r=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function i(i){i.innerHTML=`
    <ui-autocomplete default-value="Mango">
      <div data-slot="stack">
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <div data-slot="row">
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
          <ui-autocomplete-clear>
            <button aria-label="Clear">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-autocomplete-clear>
          <ui-autocomplete-trigger>
            <button aria-label="Show fruits">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-autocomplete-trigger>
        </div>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${r.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{i as mount};