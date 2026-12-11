import{a as r,aa as t,ea as n,ga as a,oa as g,v as u}from"../chunks/chunk-V4LHUZ3D.js";var l=[{value:"reply",icon:t,mirror:!0},{value:"remind",icon:u},{value:"search",icon:n},{value:"share",icon:a},{value:"clear",icon:g}];function o(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-trigger-menu>
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type / for commands\u2026"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
      <ui-trigger-menu-content>
        <ui-trigger-menu-list>
          ${l.map(e=>`
                <ui-trigger-menu-item value="${e.value}">
                  <ui-trigger-menu-item-icon${e.mirror?" mirror":""}>
                    ${r(e.icon,{"aria-hidden":"true"}).outerHTML}
                  </ui-trigger-menu-item-icon>
                  ${e.value}
                </ui-trigger-menu-item>`).join("")}
        </ui-trigger-menu-list>
      </ui-trigger-menu-content>
    </ui-trigger-menu>
  `),i.querySelector("ui-trigger-menu").triggers=[{char:"/",boundary:"start",type:"command"}]}export{o as mount};
