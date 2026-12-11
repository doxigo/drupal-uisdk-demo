import{a as u}from"../chunks/chunk-M6JXTHZX.js";var n=[{author:"Ada",date:"2026-11-10",time:"Nov 10",text:"Shipped the new onboarding flow."},{author:"Grace",date:"2026-11-10",time:"Nov 10",text:"Fixed the flaky upload test."},{author:"Linus",date:"2026-11-09",time:"Nov 9",text:"Moved the docs to the new theme."},{author:"Margaret",date:"2026-11-09",time:"Nov 9",text:"Wrote the launch checklist."},{author:"Ada",date:"2026-11-08",time:"Nov 8",text:"Cut search latency in half."},{author:"Grace",date:"2026-11-07",time:"Nov 7",text:"Added keyboard shortcuts to the editor."},{author:"Linus",date:"2026-11-06",time:"Nov 6",text:"Cleaned up the old billing code."},{author:"Margaret",date:"2026-11-05",time:"Nov 5",text:"Ran the accessibility review."},{author:"Ada",date:"2026-11-04",time:"Nov 4",text:"Started the mobile layout."}],i=3,l=e=>`
  <ui-timeline-item>
    <ui-timeline-marker></ui-timeline-marker>
    <ui-timeline-connector></ui-timeline-connector>
    <ui-timeline-title>${e.author}</ui-timeline-title>
    <ui-timeline-time><time datetime="${e.date}">${e.time}</time></ui-timeline-time>
    <ui-timeline-description>${e.text}</ui-timeline-description>
  </ui-timeline-item>`;function m(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Load More</button>
      </div>
      <ui-timeline feed aria-label="Team updates">
        ${n.slice(0,i).map(l).join("")}
      </ui-timeline>
    </div>
  `);let a=e.querySelector("ui-timeline"),t=e.querySelector("button"),o=i,d;return t.addEventListener("click",()=>{a.busy=!0,t.disabled=!0,t.textContent="Loading\u2026",d=setTimeout(()=>{a.insertAdjacentHTML("beforeend",n.slice(o,o+i).map(l).join("")),o+=i,a.busy=!1,t.disabled=o>=n.length,t.textContent="Load More",u(e,`Loaded ${i} more updates`)},600)}),()=>clearTimeout(d)}export{m as mount};
