import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{id:1,name:`Hollis Grant`,email:`hollis@example.com`},{id:2,name:`Inès Moreau`,email:`ines@example.com`},{id:3,name:`Kofi Mensah`,email:`kofi@example.com`},{id:4,name:`Wren Takahashi`,email:`wren@example.com`}];function a(a){a.innerHTML=`
    <ui-field>
      <ui-field-label>Assignee</ui-field-label>
      <ui-select name="assignee" placeholder="Unassigned">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${i.map(n=>`
                <ui-select-item>
                  <span data-slot="stack">
                    ${n.name}
                    <span data-slot="hint">${n.email}</span>
                  </span>
                  <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join(``)}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `;let o=a.querySelector(`ui-select`);o.itemToValue=e=>String(e.id),o.itemToLabel=e=>e.name,o.isItemEqualToValue=(e,t)=>e.id===t.id,a.querySelectorAll(`ui-select-item`).forEach((e,t)=>e.value=i[t]),o.value={...i[1]},o.addEventListener(`valuechange`,e=>{let t=e.detail.value;r(a,`Submits assignee=${t?t.id:``}`)})}export{a as mount};