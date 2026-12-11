import"../chunks/autocomplete-DGBXL9N3.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[`react hooks`,`tailwind grid`,`web components`,`vue v-model`];function n(n){n.innerHTML=`
    <form role="search" data-slot="stack">
      <ui-autocomplete submit-on-select name="q">
        <ui-autocomplete-input>
          <input type="search" aria-label="Search" placeholder="Search…" />
        </ui-autocomplete-input>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-empty>No results.</ui-autocomplete-empty>
          <ui-autocomplete-list>
            ${t.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </form>
  `,n.querySelector(`form`).addEventListener(`submit`,e=>e.preventDefault()),n.querySelector(`ui-autocomplete`).addEventListener(`submit`,t=>{e(n,`Searched “${t.detail.value}”`)})}export{n as mount};