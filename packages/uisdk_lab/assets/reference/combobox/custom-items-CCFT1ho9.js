import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{id:1,name:`Hollis Grant`,username:`hollis`,role:`Owner`},{id:2,name:`Inès Moreau`,username:`ines`,role:`Admin`},{id:3,name:`Kofi Mensah`,username:`kofi`,role:`Member`},{id:4,name:`Wren Takahashi`,username:`wren`,role:`Member`},{id:5,name:`Tomasz Wójcik`,username:`tomasz`,role:`Guest`}];function i(i){i.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Owner</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search people…" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show people">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No people found.</ui-combobox-empty>
        <ui-combobox-list>
          ${r.map(n=>`
                <ui-combobox-item value="${n.username}" label="${n.name}" keywords="${n.username}">
                  <span data-slot="badge">${n.name.slice(0,1)}</span>
                  <span data-slot="stack">
                    <span>${n.name}</span>
                    <span data-slot="hint">@${n.username}</span>
                  </span>
                  <span data-slot="hint">${n.role}</span>
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `}export{i as mount};