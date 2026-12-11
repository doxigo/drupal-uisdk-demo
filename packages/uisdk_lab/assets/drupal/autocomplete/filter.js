var o=[{value:"feature",label:"feature",keywords:["enhancement","request"]},{value:"fix",label:"fix",keywords:["bug","patch"]},{value:"docs",label:"docs",keywords:["documentation","readme"]},{value:"performance",label:"performance",keywords:["speed","slow"]},{value:"security",label:"security",keywords:["vulnerability"]},{value:"refactor",label:"refactor",keywords:["cleanup"]}];function l(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-autocomplete filter="startsWith">
      <div data-slot="stack">
        <ui-autocomplete-label>Tag</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="Try \u201Cbug\u201D" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No tags found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${o.map(e=>`
                <ui-autocomplete-item value="${e.value}" label="${e.label}" keywords="${e.keywords.join(",")}">
                  ${e.label}
                  <span data-slot="hint">${e.keywords[0]}</span>
                </ui-autocomplete-item>
              `).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{l as mount};
