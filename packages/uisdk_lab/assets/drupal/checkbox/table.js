import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{T as o,a as i,k as t}from"../chunks/chunk-V4LHUZ3D.js";var l=[{id:"hollis",name:"Hollis Grant",email:"hollis@example.com",role:"Owner"},{id:"ines",name:"In\xE8s Moreau",email:"ines@example.com",role:"Editor"},{id:"kofi",name:"Kofi Mensah",email:"kofi@example.com",role:"Viewer"},{id:"wren",name:"Wren Takahashi",email:"wren@example.com",role:"Editor"}];function n(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-checkbox-group aria-label="Team members" default-value="hollis" all-values="${l.map(e=>e.id).join(",")}">
      <table>
        <caption data-slot="visually-hidden">Team members</caption>
        <thead>
          <tr>
            <th>
              <ui-checkbox aria-label="Select all" parent>
                <ui-checkbox-indicator>
                  ${i(t,{"aria-hidden":"true"}).outerHTML}
                  ${i(o,{"aria-hidden":"true"}).outerHTML}
                </ui-checkbox-indicator>
              </ui-checkbox>
            </th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          ${l.map(e=>`
                <tr>
                  <td>
                    <ui-checkbox value="${e.id}" aria-label="Select ${e.name}">
                      <ui-checkbox-indicator>
                        ${i(t,{"aria-hidden":"true"}).outerHTML}
                      </ui-checkbox-indicator>
                    </ui-checkbox>
                  </td>
                  <td>${e.name}</td>
                  <td>${e.email}</td>
                  <td>${e.role}</td>
                </tr>
              `).join("")}
        </tbody>
      </table>
    </ui-checkbox-group>
  `),a.querySelector("ui-checkbox-group").addEventListener("valuechange",e=>{r(a,`${e.detail.value.length} of ${l.length} selected`)})}export{n as mount};
