import"../chunks/autocomplete-DGBXL9N3.js";var e=[{value:`feature`,label:`feature`,keywords:[`enhancement`,`request`]},{value:`fix`,label:`fix`,keywords:[`bug`,`patch`]},{value:`docs`,label:`docs`,keywords:[`documentation`,`readme`]},{value:`performance`,label:`performance`,keywords:[`speed`,`slow`]},{value:`security`,label:`security`,keywords:[`vulnerability`]},{value:`refactor`,label:`refactor`,keywords:[`cleanup`]}];function t(t){t.innerHTML=`
    <ui-autocomplete filter="startsWith">
      <div data-slot="stack">
        <ui-autocomplete-label>Tag</ui-autocomplete-label>
        <ui-autocomplete-input>
          <input placeholder="Try “bug”" />
        </ui-autocomplete-input>
      </div>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No tags found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${e.map(e=>`
                <ui-autocomplete-item value="${e.value}" label="${e.label}" keywords="${e.keywords.join(`,`)}">
                  ${e.label}
                  <span data-slot="hint">${e.keywords[0]}</span>
                </ui-autocomplete-item>
              `).join(``)}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `}export{t as mount};