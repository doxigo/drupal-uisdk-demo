var u=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function n(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="open" data-size="sm">Open</button>
        <button type="button" data-action="type" data-size="sm">Type \u201CPea\u201D</button>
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
            ${u.map(t=>`<ui-autocomplete-item value="${t}">${t}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `);let o=e.querySelector("ui-autocomplete").api,a={open:()=>o.open(),type:()=>o.setValue("Pea"),clear:()=>o.clear(),focus:()=>o.focus()};for(let t of e.querySelectorAll("[data-action]"))t.addEventListener("click",()=>a[t.dataset.action]())}export{n as mount};
