import{L as n,a as e,g as l,ra as a}from"../chunks/chunk-V4LHUZ3D.js";var c=[{icon:l,label:"Bold"},{icon:n,label:"Italic"},{icon:a,label:"Underline"}];function u(o){let i=`formatting-${crypto.randomUUID()}`;o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="row" role="group" aria-label="Formatting">
      ${c.map(t=>`
            <ui-tooltip-trigger for="${i}" payload="${t.label}">
              <button aria-label="${t.label}">${e(t.icon,{"aria-hidden":"true"}).outerHTML}</button>
            </ui-tooltip-trigger>
          `).join("")}
      <ui-tooltip id="${i}">
        <ui-tooltip-content></ui-tooltip-content>
      </ui-tooltip>
    </div>
  `);let r=o.querySelector("ui-tooltip"),p=o.querySelector("ui-tooltip-content");r.addEventListener("payloadchange",t=>{p.textContent=t.detail.value??""})}export{u as mount};
