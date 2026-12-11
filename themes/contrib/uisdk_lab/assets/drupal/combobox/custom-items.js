import{a as e,k as i,l as n}from"../chunks/chunk-V4LHUZ3D.js";var t=[{id:1,name:"Hollis Grant",username:"hollis",role:"Owner"},{id:2,name:"In\xE8s Moreau",username:"ines",role:"Admin"},{id:3,name:"Kofi Mensah",username:"kofi",role:"Member"},{id:4,name:"Wren Takahashi",username:"wren",role:"Member"},{id:5,name:"Tomasz W\xF3jcik",username:"tomasz",role:"Guest"}];function b(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Owner</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search people\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show people">${e(n,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No people found.</ui-combobox-empty>
        <ui-combobox-list>
          ${t.map(o=>`
                <ui-combobox-item value="${o.username}" label="${o.name}" keywords="${o.username}">
                  <span data-slot="badge">${o.name.slice(0,1)}</span>
                  <span data-slot="stack">
                    <span>${o.name}</span>
                    <span data-slot="hint">@${o.username}</span>
                  </span>
                  <span data-slot="hint">${o.role}</span>
                  <ui-combobox-item-indicator>${e(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `)}export{b as mount};
