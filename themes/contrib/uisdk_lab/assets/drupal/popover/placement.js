import{a as n,k as r,l as u}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"top",label:"Top"},{value:"right",label:"Right"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"}],c=[{value:"start",label:"Start"},{value:"center",label:"Center"},{value:"end",label:"End"}],v=n(r,{"aria-hidden":"true"}).outerHTML,d=n(u,{"aria-hidden":"true"}).outerHTML;function a(e,l,i,o){return`
    <ui-select data-attribute="${e}" default-value="${i}">
      <ui-select-label>${l}</ui-select-label>
      <ui-select-trigger>
        <button>
          <ui-select-value></ui-select-value>
          ${d}
        </button>
      </ui-select-trigger>
      <ui-select-content hidden>
        ${o.map(t=>`
              <ui-select-item value="${t.value}">
                ${t.label}
                <ui-select-item-indicator>${v}</ui-select-item-indicator>
              </ui-select-item>
            `).join("")}
      </ui-select-content>
    </ui-select>
  `}function b(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${a("side","Side","bottom",s)}
        ${a("align","Align","center",c)}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Delivery</button>
        </ui-popover-trigger>
        <ui-popover-content side="bottom" align="center" side-offset="8">
          <ui-popover-title>Delivery window</ui-popover-title>
          <ui-popover-description>Arrives Tuesday between 9 AM and noon.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let l=e.querySelector("ui-popover-content");for(let i of e.querySelectorAll("ui-select"))i.addEventListener("valuechange",o=>{let t=o.detail.value;typeof t=="string"&&l.setAttribute(i.dataset.attribute,t)})}export{b as mount};
