import{a as o}from"../chunks/chunk-M6JXTHZX.js";var l=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Grape","Lemon","Mango","Orange","Peach","Pear","Pineapple","Strawberry"];function d(e){e.hasChildNodes()||(e.innerHTML=`
    <form id="order" data-slot="stack">
      <ui-field>
        <ui-field-label>Fruit</ui-field-label>
        <ui-autocomplete name="fruit" form="order" required default-value="Apple">
          <ui-autocomplete-input>
            <input />
          </ui-autocomplete-input>
          <ui-autocomplete-content hidden>
            <ui-autocomplete-empty>No fruits found.</ui-autocomplete-empty>
            <ui-autocomplete-list>
              ${l.map(t=>`<ui-autocomplete-item value="${t}">${t}</ui-autocomplete-item>`).join("")}
            </ui-autocomplete-list>
          </ui-autocomplete-content>
        </ui-autocomplete>
        <ui-field-description>Any fruit, listed or not.</ui-field-description>
        <div><ui-field-error></ui-field-error></div>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `);let i=e.querySelector("form");i.addEventListener("submit",t=>{t.preventDefault();let u=[...new FormData(i)].map(([a,r])=>`${a}=${r}`);o(e,`Submitted ${u.join("&")}`)})}export{d as mount};
