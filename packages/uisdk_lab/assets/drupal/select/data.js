import{a as t,k as l,l as i}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"free",label:"Free"},{value:"pro",label:"Pro"},{value:"team",label:"Team"}],s=[{value:"enterprise",label:"Enterprise"},{value:"education",label:"Education",disabled:!0}],r=[...u,{type:"separator"},{type:"group",label:"Contact sales",items:s}],a=e=>`
  <ui-select-item value="${e.value}"${e.disabled?" disabled":""}>
    ${e.label}
    <ui-select-item-indicator>${t(l,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
  </ui-select-item>
`;function c(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Plan</ui-field-label>
      <ui-select default-value="pro">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${t(i,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          ${u.map(a).join("")}
          <ui-select-separator></ui-select-separator>
          <ui-select-group>
            <ui-select-group-label>Contact sales</ui-select-group-label>
            ${s.map(a).join("")}
          </ui-select-group>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `),e.querySelector("ui-select").items=r}export{c as mount};
