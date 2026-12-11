import{G as a,Y as l,a as i,aa as c,b as o,ja as m,v as u}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"Starred",icon:m},{value:"Drafts",icon:l},{value:"Replies",icon:c,mirror:!0},{value:"Attachments",icon:a},{value:"Archived",icon:o},{value:"Scheduled",icon:u}];function p(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-autocomplete>
      <ui-autocomplete-input>
        <input type="search" aria-label="Search mail" placeholder="Search mail\u2026" />
      </ui-autocomplete-input>
      <ui-autocomplete-content hidden>
        <ui-autocomplete-empty>No searches found.</ui-autocomplete-empty>
        <ui-autocomplete-list>
          ${n.map(e=>`
                <ui-autocomplete-item value="${e.value}"><ui-autocomplete-item-icon ${e.mirror?"mirror":""}>${i(e.icon,{"aria-hidden":"true"}).outerHTML}</ui-autocomplete-item-icon>${e.value}</ui-autocomplete-item>
              `).join("")}
        </ui-autocomplete-list>
      </ui-autocomplete-content>
    </ui-autocomplete>
  `)}export{p as mount};
