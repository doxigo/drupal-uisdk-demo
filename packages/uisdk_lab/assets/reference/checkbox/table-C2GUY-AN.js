import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/minus-CVcr7ea5.js";import{log as r}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";var i=[{id:`hollis`,name:`Hollis Grant`,email:`hollis@example.com`,role:`Owner`},{id:`ines`,name:`Inès Moreau`,email:`ines@example.com`,role:`Editor`},{id:`kofi`,name:`Kofi Mensah`,email:`kofi@example.com`,role:`Viewer`},{id:`wren`,name:`Wren Takahashi`,email:`wren@example.com`,role:`Editor`}];function a(a){a.innerHTML=`
    <ui-checkbox-group aria-label="Team members" default-value="hollis" all-values="${i.map(e=>e.id).join(`,`)}">
      <table>
        <caption data-slot="visually-hidden">Team members</caption>
        <thead>
          <tr>
            <th>
              <ui-checkbox aria-label="Select all" parent>
                <ui-checkbox-indicator>
                  ${e(t,{"aria-hidden":`true`}).outerHTML}
                  ${e(n,{"aria-hidden":`true`}).outerHTML}
                </ui-checkbox-indicator>
              </ui-checkbox>
            </th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          ${i.map(n=>`
                <tr>
                  <td>
                    <ui-checkbox value="${n.id}" aria-label="Select ${n.name}">
                      <ui-checkbox-indicator>
                        ${e(t,{"aria-hidden":`true`}).outerHTML}
                      </ui-checkbox-indicator>
                    </ui-checkbox>
                  </td>
                  <td>${n.name}</td>
                  <td>${n.email}</td>
                  <td>${n.role}</td>
                </tr>
              `).join(``)}
        </tbody>
      </table>
    </ui-checkbox-group>
  `,a.querySelector(`ui-checkbox-group`).addEventListener(`valuechange`,e=>{r(a,`${e.detail.value.length} of ${i.length} selected`)})}export{a as mount};