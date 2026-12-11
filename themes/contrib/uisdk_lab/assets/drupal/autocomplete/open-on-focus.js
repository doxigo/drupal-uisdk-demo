var o=["react hooks","tailwind grid","web components","vue v-model"];function u(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-autocomplete open-on-focus>
      <ui-autocomplete-input>
        <input aria-label="Search" placeholder="Search\u2026" />
      </ui-autocomplete-input>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No results.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          <ui-autocomplete-group>
            <ui-autocomplete-group-label>Recent searches</ui-autocomplete-group-label>
            ${o.map(t=>`<ui-autocomplete-item value="${t}">${t}</ui-autocomplete-item>`).join("")}
          </ui-autocomplete-group>
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{u as mount};
