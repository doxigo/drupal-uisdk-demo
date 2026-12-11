import{a as o}from"../chunks/chunk-M6JXTHZX.js";var u=["react hooks","tailwind grid","web components","vue v-model"];function a(t){t.hasChildNodes()||(t.innerHTML=`
    <form role="search" data-slot="stack">
      <ui-autocomplete submit-on-select name="q">
        <ui-autocomplete-input>
          <input type="search" aria-label="Search" placeholder="Search\u2026" />
        </ui-autocomplete-input>
        <ui-autocomplete-content hidden>
          <ui-autocomplete-empty>No results.</ui-autocomplete-empty>
          <ui-autocomplete-list>
            ${u.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-list>
        </ui-autocomplete-content>
      </ui-autocomplete>
    </form>
  `),t.querySelector("form").addEventListener("submit",e=>e.preventDefault()),t.querySelector("ui-autocomplete").addEventListener("submit",e=>{o(t,`Searched \u201C${e.detail.value}\u201D`)})}export{a as mount};
