import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/chevron-up-CVz71cZz.js";import{t as i}from"../chunks/search-Dnq0diJq.js";var a=[{id:1,name:`Hollis Grant`,username:`hollis`,role:`Owner`},{id:2,name:`Inès Moreau`,username:`ines`,role:`Admin`},{id:3,name:`Kofi Mensah`,username:`kofi`,role:`Member`},{id:4,name:`Wren Takahashi`,username:`wren`,role:`Member`},{id:5,name:`Tomasz Wójcik`,username:`tomasz`,role:`Guest`}],o=t=>e(t?r:n,{"aria-hidden":`true`}).outerHTML,s=n=>n.hasAttribute(`data-selected`)?e(t,{"aria-hidden":`true`}).outerHTML:n.hasAttribute(`data-highlighted`)?`<kbd data-slot="kbd">Enter</kbd>`:``;function c(t){t.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Assignee</ui-combobox-label>
        <div data-slot="row">
          <div data-slot="row">
            ${e(i,{"aria-hidden":`true`}).outerHTML}
            <ui-combobox-input>
              <input placeholder="Search people…" />
            </ui-combobox-input>
          </div>
          <ui-combobox-trigger>
            <button aria-label="Show people">${o(!1)}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No one by that name.</ui-combobox-empty>
        <ui-combobox-list>
          ${a.map(e=>`
                <ui-combobox-item value="${e.username}" label="${e.name}" keywords="${e.username}">
                  <span data-slot="badge">${e.name.slice(0,1)}</span>
                  <span data-slot="stack">
                    ${e.name}
                    <span data-slot="hint">@${e.username}</span>
                  </span>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `;let n=e=>{e.localName===`button`&&(e.innerHTML=o(e.hasAttribute(`data-open`))),e.localName===`ui-combobox-item`&&(e.querySelector(`:scope > svg, :scope > kbd`)?.remove(),e.insertAdjacentHTML(`beforeend`,s(e)))},r=new MutationObserver(e=>e.forEach(e=>n(e.target)));r.observe(t.querySelector(`ui-combobox-trigger`),{subtree:!0,attributeFilter:[`data-open`]}),r.observe(t.querySelector(`ui-combobox-list`),{subtree:!0,attributeFilter:[`data-selected`,`data-highlighted`]})}export{c as mount};