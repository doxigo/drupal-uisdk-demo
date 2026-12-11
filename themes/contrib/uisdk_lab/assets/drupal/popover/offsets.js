import{a as o,k as n,l as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[{attribute:"side-offset",label:"Side offset",value:"8",values:["4","8","16","24"]},{attribute:"align-offset",label:"Align offset",value:"0",values:["-16","0","16"]},{attribute:"collision-padding",label:"Collision padding",value:"8",values:["8","24","48"]}],s=o(n,{"aria-hidden":"true"}).outerHTML,c=o(u,{"aria-hidden":"true"}).outerHTML;function v(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${r.map(e=>`
              <ui-select data-attribute="${e.attribute}" default-value="${e.value}">
                <ui-select-label>${e.label}</ui-select-label>
                <ui-select-trigger>
                  <button>
                    <ui-select-value></ui-select-value>
                    ${c}
                  </button>
                </ui-select-trigger>
                <ui-select-content hidden>
                  ${e.values.map(i=>`
                        <ui-select-item value="${i}">
                          ${i}px
                          <ui-select-item-indicator>${s}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join("")}
                </ui-select-content>
              </ui-select>
            `).join("")}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Delivery</button>
        </ui-popover-trigger>
        <ui-popover-content align="start" side-offset="8" align-offset="0" collision-padding="8">
          <ui-popover-title>Delivery window</ui-popover-title>
          <ui-popover-description>Arrives Tuesday between 9 AM and noon.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let a=t.querySelector("ui-popover-content");for(let e of t.querySelectorAll("ui-select"))e.addEventListener("valuechange",i=>{let l=i.detail.value;typeof l=="string"&&a.setAttribute(e.dataset.attribute,l)})}export{v as mount};
