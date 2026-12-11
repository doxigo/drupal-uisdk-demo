import{a}from"../chunks/chunk-M6JXTHZX.js";var i=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function u(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-autocomplete debug>
        <ui-autocomplete-label>Fruit (12 characters at most)</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input />
        </ui-autocomplete-input>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
          <ui-autocomplete-list>
            ${i.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </div>
  `);let l=t.querySelector("ui-autocomplete");l.addEventListener("valuechange",e=>{if(e.detail.value.length>12)return e.preventDefault();a(t,`text: ${e.detail.reason}`)}),l.addEventListener("openchange",e=>{a(t,`${e.detail.value?"opened":"closed"}: ${e.detail.reason}`)}),l.addEventListener("openchangecomplete",e=>{a(t,`${e.detail.value?"opened":"closed"} and settled`)}),l.addEventListener("highlight",e=>{e.detail.value&&a(t,`highlighted ${e.detail.value}`)})}export{u as mount};
