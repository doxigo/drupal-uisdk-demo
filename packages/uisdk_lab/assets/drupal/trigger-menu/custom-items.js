import{a as t,va as u}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"hollis",label:"Hollis Grant"},{value:"ines",label:"In\xE8s Moreau"},{value:"kofi",label:"Kofi Mensah"},{value:"wren",label:"Wren Takahashi"},{value:"tomasz",label:"Tomasz W\xF3jcik",disabled:!0}];function n(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ and a first name\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list>
          <ui-trigger-menu-group>
            <ui-trigger-menu-group-label>People</ui-trigger-menu-group-label>
            ${a.map(e=>`
                  <ui-trigger-menu-item value="${e.value}" label="${e.label}"${e.disabled?" disabled":""}>
                    ${e.label}
                    <span data-slot="hint">${e.disabled?"Deactivated":`@${e.value}`}</span>
                  </ui-trigger-menu-item>`).join("")}
          </ui-trigger-menu-group>
          <ui-trigger-menu-separator></ui-trigger-menu-separator>
          <ui-trigger-menu-item value="here" label="here" keywords="everyone,channel">
            <ui-trigger-menu-item-icon>
              ${t(u,{"aria-hidden":"true"}).outerHTML}
            </ui-trigger-menu-item-icon>
            Notify everyone here
          </ui-trigger-menu-item>
        </ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `);let r=i.querySelector("ui-trigger-menu");r.triggers=[{char:"@",spaces:2,maxLength:30,pattern:/[\p{L}.'-]/u,filter:"startsWith",insert:e=>`@${e.label.split(" ")[0]} `}],r.addEventListener("itemselect",e=>{e.detail.value==="here"&&e.detail.insert("@here ")})}export{n as mount};
