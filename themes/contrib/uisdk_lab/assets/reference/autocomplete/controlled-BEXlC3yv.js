import"../chunks/autocomplete-DGBXL9N3.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[`Apple`,`Apricot`,`Avocado`,`Banana`,`Blackberry`,`Blueberry`,`Cherry`,`Grape`,`Lemon`,`Mango`,`Orange`,`Peach`,`Pear`,`Pineapple`,`Strawberry`];function n(n){n.innerHTML=`
    <div data-slot="stack">
      <ui-autocomplete debug>
        <ui-autocomplete-label>Fruit (12 characters at most)</ui-autocomplete-label>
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
    </div>
  `;let r=n.querySelector(`ui-autocomplete`);r.addEventListener(`valuechange`,t=>{if(t.detail.value.length>12)return t.preventDefault();e(n,`text: ${t.detail.reason}`)}),r.addEventListener(`openchange`,t=>{e(n,`${t.detail.value?`opened`:`closed`}: ${t.detail.reason}`)}),r.addEventListener(`openchangecomplete`,t=>{e(n,`${t.detail.value?`opened`:`closed`} and settled`)}),r.addEventListener(`highlight`,t=>{t.detail.value&&e(n,`highlighted ${t.detail.value}`)})}export{n as mount};