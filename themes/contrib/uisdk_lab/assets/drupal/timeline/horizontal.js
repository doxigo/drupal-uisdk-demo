var t=[{title:"Kickoff",dateTime:"2026-01",time:"January"},{title:"Design review",dateTime:"2026-03",time:"March"},{title:"Beta",dateTime:"2026-06",time:"June"},{title:"Launch",dateTime:"2026-09",time:"September"}];function m(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-timeline orientation="horizontal" loop="false" aria-label="Roadmap">
      ${t.map(e=>`
            <ui-timeline-item>
              <ui-timeline-marker></ui-timeline-marker>
              <ui-timeline-connector></ui-timeline-connector>
              <ui-timeline-title>${e.title}</ui-timeline-title>
              <ui-timeline-time><time datetime="${e.dateTime}">${e.time}</time></ui-timeline-time>
            </ui-timeline-item>`).join("")}
    </ui-timeline>
  `)}export{m as mount};
