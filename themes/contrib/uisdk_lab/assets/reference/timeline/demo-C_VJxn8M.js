import"../chunks/timeline-tQlNSTiK.js";var e=[{title:`Deployed to production`,dateTime:`2026-11-10T14:32`,time:`Today, 2:32 PM`,description:`Version 2.4.1 is live in every region.`},{title:`Checks passed`,dateTime:`2026-11-10T14:20`,time:`Today, 2:20 PM`,description:`312 tests and the bundle size budget.`},{title:`Pull request merged`,dateTime:`2026-11-10T13:58`,time:`Today, 1:58 PM`,description:`Ada merged Cache search results into main.`},{title:`Review requested`,dateTime:`2026-11-09T17:05`,time:`Yesterday, 5:05 PM`,description:`Grace and Linus were asked to review.`}];function t(t){t.innerHTML=`
    <ui-timeline aria-label="Activity">
      ${e.map(e=>`
            <ui-timeline-item>
              <ui-timeline-marker></ui-timeline-marker>
              <ui-timeline-connector></ui-timeline-connector>
              <ui-timeline-title>${e.title}</ui-timeline-title>
              <ui-timeline-time><time datetime="${e.dateTime}">${e.time}</time></ui-timeline-time>
              <ui-timeline-description>${e.description}</ui-timeline-description>
            </ui-timeline-item>`).join(``)}
    </ui-timeline>
  `}export{t as mount};