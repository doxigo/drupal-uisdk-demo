import{a as t,k as l}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"placed",title:"Order placed",dateTime:"2026-11-01",time:"Nov 1",description:"We received your order.",status:"complete"},{value:"packed",title:"Packed",dateTime:"2026-11-02",time:"Nov 2",description:"Your items left the shelf.",status:"complete"},{value:"shipped",title:"Shipped",dateTime:"2026-11-03",time:"Nov 3",description:"On its way with the carrier.",status:"current"},{value:"delivered",title:"Delivered",dateTime:"2026-11-05",time:"Nov 5",description:"Expected by Thursday.",status:"upcoming"}];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Go to Current Step</button>
      </div>
      <ui-timeline aria-label="Order status">
        ${a.map(e=>`
              <ui-timeline-item value="${e.value}" status="${e.status}">
                <ui-timeline-marker>${e.status==="complete"?t(l,{"aria-hidden":"true"}).outerHTML:""}</ui-timeline-marker>
                <ui-timeline-connector></ui-timeline-connector>
                <ui-timeline-title>${e.title}</ui-timeline-title>
                <ui-timeline-time><time datetime="${e.dateTime}">${e.time}</time></ui-timeline-time>
                <ui-timeline-description>${e.description}</ui-timeline-description>
              </ui-timeline-item>`).join("")}
      </ui-timeline>
    </div>
  `);let n=i.querySelector("ui-timeline");i.querySelector('[data-slot="controls"] button').addEventListener("click",()=>n.api.focus("shipped"))}export{u as mount};
