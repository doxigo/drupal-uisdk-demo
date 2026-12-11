import"../chunks/autocomplete-DGBXL9N3.js";var e=[`react hooks`,`tailwind grid`,`web components`,`vue v-model`],t=[...e,`react server components`,`tailwind colors`,`vue router`],n=[{type:`group`,label:`Recent searches`,items:e}];function r(e){e.innerHTML=`
    <ui-autocomplete open-on-focus>
      <ui-autocomplete-input>
        <input type="search" aria-label="Search docs" placeholder="Search docs…" />
      </ui-autocomplete-input>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No topics found.</ui-autocomplete-empty>
        <ui-autocomplete-list></ui-autocomplete-list>
      </ui-autocomplete-content>
      <template>
        <ui-autocomplete-group>
          <ui-autocomplete-group-label></ui-autocomplete-group-label>
          <ui-autocomplete-item>
            <ui-autocomplete-item-text></ui-autocomplete-item-text>
          </ui-autocomplete-item>
        </ui-autocomplete-group>
      </template>
    </ui-autocomplete>
  `;let r=e.querySelector(`ui-autocomplete`);r.announcement=e=>e.type===`results`?`${e.count} ${e.count===1?`topic`:`topics`}`:null,r.emptyItems=n,r.items=t}export{r as mount};