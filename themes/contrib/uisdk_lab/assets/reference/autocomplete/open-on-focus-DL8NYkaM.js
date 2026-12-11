import"../chunks/autocomplete-DGBXL9N3.js";var e=[`react hooks`,`tailwind grid`,`web components`,`vue v-model`];function t(t){t.innerHTML=`
    <ui-autocomplete open-on-focus>
      <ui-autocomplete-input>
        <input aria-label="Search" placeholder="Search…" />
      </ui-autocomplete-input>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No results.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          <ui-autocomplete-group>
            <ui-autocomplete-group-label>Recent searches</ui-autocomplete-group-label>
            ${e.map(e=>`<ui-autocomplete-item value="${e}">${e}</ui-autocomplete-item>`).join(``)}
          </ui-autocomplete-group>
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};