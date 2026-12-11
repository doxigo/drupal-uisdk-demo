import{a as t,la as r,ma as n,na as i}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"start",label:"Align start",icon:i,mirror:!0},{value:"center",label:"Align center",icon:r,mirror:!1},{value:"end",label:"Align end",icon:n,mirror:!0}];function u(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-toggle-group default-value="start" deselectable="false" aria-label="Text alignment">
      ${a.map(e=>`
            <ui-toggle value="${e.value}">
              <button aria-label="${e.label}">
                <ui-toggle-icon${e.mirror?" mirror":""}>${t(e.icon,{"aria-hidden":"true"}).outerHTML}</ui-toggle-icon>
              </button>
            </ui-toggle>
          `).join("")}
    </ui-toggle-group>
  `)}export{u as mount};
