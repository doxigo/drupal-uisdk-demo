var u=["react hooks","tailwind grid","web components","vue v-model"],c=[...u,"react server components","tailwind colors","vue router"],i=[{type:"group",label:"Recent searches",items:u}];function p(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-autocomplete open-on-focus>
      <ui-autocomplete-input>
        <input type="search" aria-label="Search docs" placeholder="Search docs\u2026" />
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
  `);let t=e.querySelector("ui-autocomplete");t.announcement=o=>o.type==="results"?`${o.count} ${o.count===1?"topic":"topics"}`:null,t.emptyItems=i,t.items=c}export{p as mount};
