import"../chunks/autocomplete-DGBXL9N3.js";var e=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="open" data-size="sm">Open</button>
        <button type="button" data-action="type" data-size="sm">Type “Pea”</button>
        <button type="button" data-action="clear" data-size="sm">Clear</button>
        <button type="button" data-action="focus" data-size="sm">Focus</button>
      </div>
      <ui-autocomplete>
        <ui-autocomplete-label>Fruit</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input />
        </ui-autocomplete-input>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
          <ui-autocomplete-list>
            ${e.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `;let n=t.querySelector(`ui-autocomplete`).api,r={open:()=>n.open(),type:()=>n.setValue(`Pea`),clear:()=>n.clear(),focus:()=>n.focus()};for(let e of t.querySelectorAll(`[data-action]`))e.addEventListener(`click`,()=>r[e.dataset.action]())}export{t as mount};