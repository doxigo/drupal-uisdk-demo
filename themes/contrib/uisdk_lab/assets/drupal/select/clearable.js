import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as a,l as t,wa as u}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik"}];function c(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-field>
      <ui-field-label>Assignee</ui-field-label>
      <ui-select default-value="ines" placeholder="Unassigned">
        <div data-slot="row">
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${i(t,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-clear>
            <button aria-label="Clear assignee">${i(u,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-select-clear>
        </div>
        <ui-select-content>
          ${s.map(e=>`
                <ui-select-item value="${e.value}">
                  ${e.label}
                  <ui-select-item-indicator>${i(a,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
    </ui-field>
  `),l.querySelector("ui-select").addEventListener("valuechange",e=>{n(l,`value: ${JSON.stringify(e.detail.value)} (${e.detail.reason})`)})}export{c as mount};
