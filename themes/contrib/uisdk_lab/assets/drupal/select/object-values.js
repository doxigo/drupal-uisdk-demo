import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as s,l as m}from"../chunks/chunk-V4LHUZ3D.js";var n=[{id:1,name:"Hollis Grant",email:"hollis@example.com"},{id:2,name:"In\xE8s Moreau",email:"ines@example.com"},{id:3,name:"Kofi Mensah",email:"kofi@example.com"},{id:4,name:"Wren Takahashi",email:"wren@example.com"}];function o(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-field>
      <ui-field-label>Assignee</ui-field-label>
      <ui-select name="assignee" placeholder="Unassigned">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${l(m,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${n.map(e=>`
                <ui-select-item>
                  <span data-slot="stack">
                    ${e.name}
                    <span data-slot="hint">${e.email}</span>
                  </span>
                  <ui-select-item-indicator>${l(s,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `);let t=a.querySelector("ui-select");t.itemToValue=e=>String(e.id),t.itemToLabel=e=>e.name,t.isItemEqualToValue=(e,i)=>e.id===i.id,a.querySelectorAll("ui-select-item").forEach((e,i)=>e.value=n[i]),t.value={...n[1]},t.addEventListener("valuechange",e=>{let i=e.detail.value;u(a,`Submits assignee=${i?i.id:""}`)})}export{o as mount};
