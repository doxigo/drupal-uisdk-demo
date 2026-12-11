import"../chunks/field-hx8J33oV.js";import"../chunks/autocomplete-DGBXL9N3.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function n(n){n.innerHTML=`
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
              ${t.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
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
  `;let r=n.querySelector(`form`);r.addEventListener(`submit`,t=>{t.preventDefault();let i=[...new FormData(r)].map(([e,t])=>`${e}=${t}`);e(n,`Submitted ${i.join(`&`)}`)})}export{n as mount};