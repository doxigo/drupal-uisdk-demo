import{a as t,ea as b,k as i,l as n,o as r}from"../chunks/chunk-V4LHUZ3D.js";var d=[{id:1,name:"Hollis Grant",username:"hollis",role:"Owner"},{id:2,name:"In\xE8s Moreau",username:"ines",role:"Admin"},{id:3,name:"Kofi Mensah",username:"kofi",role:"Member"},{id:4,name:"Wren Takahashi",username:"wren",role:"Member"},{id:5,name:"Tomasz W\xF3jcik",username:"tomasz",role:"Guest"}],s=o=>t(o?r:n,{"aria-hidden":"true"}).outerHTML,c=o=>o.hasAttribute("data-selected")?t(i,{"aria-hidden":"true"}).outerHTML:o.hasAttribute("data-highlighted")?'<kbd data-slot="kbd">Enter</kbd>':"";function h(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Assignee</ui-combobox-label>
        <div data-slot="row">
          <div data-slot="row">
            ${t(b,{"aria-hidden":"true"}).outerHTML}
            <ui-combobox-input>
              <input placeholder="Search people\u2026" />
            </ui-combobox-input>
          </div>
          <ui-combobox-trigger>
            <button aria-label="Show people">${s(!1)}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No one by that name.</ui-combobox-empty>
        <ui-combobox-list>
          ${d.map(e=>`
                <ui-combobox-item value="${e.username}" label="${e.name}" keywords="${e.username}">
                  <span data-slot="badge">${e.name.slice(0,1)}</span>
                  <span data-slot="stack">
                    ${e.name}
                    <span data-slot="hint">@${e.username}</span>
                  </span>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `);let m=e=>{e.localName==="button"&&(e.innerHTML=s(e.hasAttribute("data-open"))),e.localName==="ui-combobox-item"&&(e.querySelector(":scope > svg, :scope > kbd")?.remove(),e.insertAdjacentHTML("beforeend",c(e)))},a=new MutationObserver(e=>e.forEach(u=>m(u.target)));a.observe(o.querySelector("ui-combobox-trigger"),{subtree:!0,attributeFilter:["data-open"]}),a.observe(o.querySelector("ui-combobox-list"),{subtree:!0,attributeFilter:["data-selected","data-highlighted"]})}export{h as mount};
