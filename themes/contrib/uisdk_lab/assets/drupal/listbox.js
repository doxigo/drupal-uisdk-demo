import{a as l,k as t}from"./chunks/chunk-V4LHUZ3D.js";var a=[{value:"comments",label:"Comments"},{value:"mentions",label:"Mentions"},{value:"reactions",label:"Reactions"},{value:"sign-ins",label:"New sign-ins"},{value:"billing",label:"Billing"}];function o(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Email me about</ui-field-label>
      <ui-listbox multiple activation="automatic" default-value="mentions">
        ${a.map(e=>`
              <ui-listbox-item value="${e.value}">
                ${e.label}
                <ui-listbox-item-indicator>${l(t,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join("")}
      </ui-listbox>
      <ui-field-description>Hold Shift to select a range, or Ctrl or \u2318 to add one.</ui-field-description>
    </ui-field>
  `)}export{o as mount};
