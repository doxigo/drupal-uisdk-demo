import{G as l,a as n}from"../chunks/chunk-V4LHUZ3D.js";var r=["Quarterly report, final revised version for the board.pdf","Notes.txt","Design review recording, October 2nd.mp4","Budget.xlsx"];function p(e){e.hasChildNodes()||(e.innerHTML=`
    <ul>
      ${r.map(t=>`
      <li>
        <ui-tooltip type="label">
          <ui-tooltip-trigger><button>${n(l,{"aria-hidden":"true"}).outerHTML}<span>${t}</span></button></ui-tooltip-trigger>
          <ui-tooltip-content>${t}</ui-tooltip-content>
        </ui-tooltip>
      </li>`).join("")}
    </ul>
  `);for(let t of e.querySelectorAll("ui-tooltip"))t.addEventListener("openchange",o=>{let i=t.querySelector("span");o.detail.value&&i&&i.scrollWidth<=i.clientWidth&&o.preventDefault()})}export{p as mount};
