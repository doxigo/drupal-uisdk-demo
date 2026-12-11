import{a,r as n}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"top",label:"Top"},{value:"right",label:"Right"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"}];function c(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls" role="group" aria-label="Side">
        ${s.map(e=>`<button type="button" data-size="sm" value="${e.value}" aria-pressed="${e.value==="bottom"}">${e.label}</button>`).join("")}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button aria-label="Help">${a(n,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-popover-trigger>
        <ui-popover-content side="bottom" side-offset="10" arrow-padding="12">
          <ui-popover-arrow></ui-popover-arrow>
          <ui-popover-title>Keyboard shortcuts</ui-popover-title>
          <ui-popover-description>Press ? anywhere to see them all.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let i=t.querySelector("[data-slot=controls]"),l=t.querySelector("ui-popover-content");i.addEventListener("click",e=>{let o=e.target.closest("button");if(o){l.setAttribute("side",o.value);for(let r of i.querySelectorAll("button"))r.setAttribute("aria-pressed",String(r===o))}}),t.querySelector("ui-popover").addEventListener("openchange",e=>{let{reason:o,event:r}=e.detail;r?.target instanceof Node&&i.contains(r.target)&&o!=="escape-key"&&e.preventDefault()})}export{c as mount};
