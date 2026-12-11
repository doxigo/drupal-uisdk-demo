import"../chunks/timeline-tQlNSTiK.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{author:`Ada`,date:`2026-11-10`,time:`Nov 10`,text:`Shipped the new onboarding flow.`},{author:`Grace`,date:`2026-11-10`,time:`Nov 10`,text:`Fixed the flaky upload test.`},{author:`Linus`,date:`2026-11-09`,time:`Nov 9`,text:`Moved the docs to the new theme.`},{author:`Margaret`,date:`2026-11-09`,time:`Nov 9`,text:`Wrote the launch checklist.`},{author:`Ada`,date:`2026-11-08`,time:`Nov 8`,text:`Cut search latency in half.`},{author:`Grace`,date:`2026-11-07`,time:`Nov 7`,text:`Added keyboard shortcuts to the editor.`},{author:`Linus`,date:`2026-11-06`,time:`Nov 6`,text:`Cleaned up the old billing code.`},{author:`Margaret`,date:`2026-11-05`,time:`Nov 5`,text:`Ran the accessibility review.`},{author:`Ada`,date:`2026-11-04`,time:`Nov 4`,text:`Started the mobile layout.`}],n=3,r=e=>`
  <ui-timeline-item>
    <ui-timeline-marker></ui-timeline-marker>
    <ui-timeline-connector></ui-timeline-connector>
    <ui-timeline-title>${e.author}</ui-timeline-title>
    <ui-timeline-time><time datetime="${e.date}">${e.time}</time></ui-timeline-time>
    <ui-timeline-description>${e.text}</ui-timeline-description>
  </ui-timeline-item>`;function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Load More</button>
      </div>
      <ui-timeline feed aria-label="Team updates">
        ${t.slice(0,n).map(r).join(``)}
      </ui-timeline>
    </div>
  `;let a=i.querySelector(`ui-timeline`),o=i.querySelector(`button`),s=n,c;return o.addEventListener(`click`,()=>{a.busy=!0,o.disabled=!0,o.textContent=`Loading…`,c=setTimeout(()=>{a.insertAdjacentHTML(`beforeend`,t.slice(s,s+n).map(r).join(``)),s+=n,a.busy=!1,o.disabled=s>=t.length,o.textContent=`Load More`,e(i,`Loaded ${n} more updates`)},600)}),()=>clearTimeout(c)}export{i as mount};