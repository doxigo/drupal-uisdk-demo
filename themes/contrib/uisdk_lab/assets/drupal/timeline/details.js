import{a as t,l as n}from"../chunks/chunk-V4LHUZ3D.js";var o=[{title:"Version 2.4",dateTime:"2026-10-28",time:"October 28",description:"Faster search and resumable uploads.",changes:["Search now matches file contents, not only names.","Uploads resume after the connection drops."]},{title:"Version 2.3",dateTime:"2026-09-30",time:"September 30",description:"Shared links and a new sidebar.",changes:["Shared links remember the folder they were opened from.","The sidebar collapses to icons on narrow screens."]},{title:"Version 2.2",dateTime:"2026-08-26",time:"August 26",description:"Dark mode follows your system.",changes:["Dark mode follows the system setting.","Avatars are sharper."]}];function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-timeline aria-label="Changelog">
      ${o.map(e=>`
            <ui-timeline-item>
              <ui-timeline-marker></ui-timeline-marker>
              <ui-timeline-connector></ui-timeline-connector>
              <ui-timeline-title>${e.title}</ui-timeline-title>
              <ui-timeline-time><time datetime="${e.dateTime}">${e.time}</time></ui-timeline-time>
              <ui-timeline-description>${e.description}</ui-timeline-description>
              <ui-collapsible>
                <ui-collapsible-trigger>
                  <button type="button" aria-expanded="false">
                    What Changed
                    ${t(n,{"aria-hidden":"true"}).outerHTML}
                  </button>
                </ui-collapsible-trigger>
                <ui-collapsible-panel hidden>
                  <ul>
                    ${e.changes.map(l=>`<li>${l}</li>`).join("")}
                  </ul>
                </ui-collapsible-panel>
              </ui-collapsible>
            </ui-timeline-item>`).join("")}
    </ui-timeline>
  `)}export{r as mount};
